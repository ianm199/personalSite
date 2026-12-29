import { EditorView } from '@codemirror/view';
import { Annotation, StateEffect, StateField, type Extension } from '@codemirror/state';

interface ImageInputHooks {
  /** Stores the image and returns the Markdown that links to it. */
  upload: (image: File) => Promise<string>;
  onProgress: (pending: number) => void;
  onError: (message: string) => void;
}

interface Anchor {
  id: number;
  pos: number;
}

const addAnchor = StateEffect.define<Anchor>();
const removeAnchor = StateEffect.define<number>();
const imageInsert = Annotation.define<boolean>();

/**
 * Where each pending upload will be inserted. Text typed at an anchor lands
 * after it; a finished image pushes the other anchors past itself, so images
 * keep the order they arrived in.
 */
const anchors = StateField.define<Anchor[]>({
  create: () => [],
  update(value, tr) {
    const assoc = tr.annotation(imageInsert) ? 1 : -1;
    let next = value.map(({ id, pos }) => ({ id, pos: tr.changes.mapPos(pos, assoc) }));
    for (const effect of tr.effects) {
      if (effect.is(addAnchor)) {
        next = [...next, effect.value];
      } else if (effect.is(removeAnchor)) {
        next = next.filter((anchor) => anchor.id !== effect.value);
      }
    }
    return next;
  },
});

function imageFiles(data: DataTransfer | null): File[] {
  return [...(data?.files ?? [])].filter((file) => file.type.startsWith('image/'));
}

/**
 * Copying cells or rich text can put a picture of the selection on the
 * clipboard beside the text; that is a text paste. A copied file carries at
 * most its own name as text.
 */
function pastedImages(data: DataTransfer | null): File[] {
  const files = imageFiles(data);
  const text = data?.getData('text/plain').trim() ?? '';
  const names = files.map((file) => file.name);
  return text === '' || text.split(/[\r\n]+/).every((line) => names.includes(line)) ? files : [];
}

function insertAtAnchor(view: EditorView, id: number, markdown: string): void {
  const anchor = view.state.field(anchors).find((candidate) => candidate.id === id);
  if (anchor === undefined) {
    return;
  }
  const { pos } = anchor;
  const line = view.state.doc.lineAt(pos);
  const followsImage = /!\[\]\([^()]*\)$/.test(line.text.slice(0, pos - line.from));
  const insert = followsImage ? `\n\n${markdown}` : markdown;
  const cursor = view.state.selection.main;
  view.dispatch({
    changes: { from: pos, insert },
    selection: cursor.empty && cursor.head === pos ? { anchor: pos + insert.length } : undefined,
    annotations: imageInsert.of(true),
  });
}

export function createImageInput(hooks: ImageInputHooks): {
  extension: Extension;
  isUploading: () => boolean;
} {
  let pending = 0;
  let lastId = 0;
  let queue = Promise.resolve();

  async function uploadInto(view: EditorView, id: number, file: File): Promise<void> {
    try {
      insertAtAnchor(view, id, await hooks.upload(file));
    } catch (err) {
      hooks.onError((err as Error).message);
    }
    view.dispatch({ effects: removeAnchor.of(id) });
    pending -= 1;
    hooks.onProgress(pending);
  }

  function accept(view: EditorView, files: File[], pos: number): boolean {
    for (const file of files) {
      const id = ++lastId;
      pending += 1;
      view.dispatch({ effects: addAnchor.of({ id, pos }) });
      queue = queue.then(() => uploadInto(view, id, file));
    }
    if (files.length > 0) {
      hooks.onProgress(pending);
    }
    return files.length > 0;
  }

  const handlers = EditorView.domEventHandlers({
    paste: (event, view) =>
      accept(view, pastedImages(event.clipboardData), view.state.selection.main.to),
    drop: (event, view) => {
      const pos = view.posAtCoords({ x: event.clientX, y: event.clientY }, false);
      return accept(view, imageFiles(event.dataTransfer), pos);
    },
  });

  return { extension: [anchors, handlers], isUploading: () => pending > 0 };
}
