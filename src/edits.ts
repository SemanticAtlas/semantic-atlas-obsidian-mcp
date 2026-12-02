export interface ProposedEdit { path: string; before: string; content: string }
interface DiffLine { kind: 'context' | 'added' | 'removed'; text: string }

/** A bounded, lossless line comparison. The changed middle is shown in full. */
export function editDiff(before: string, after: string): DiffLine[] {
	const oldLines = before.split('\n'), newLines = after.split('\n');
	let prefix = 0;
	while (prefix < oldLines.length && prefix < newLines.length && oldLines[prefix] === newLines[prefix]) prefix++;
	let suffix = 0;
	while (suffix < oldLines.length - prefix && suffix < newLines.length - prefix && oldLines[oldLines.length - 1 - suffix] === newLines[newLines.length - 1 - suffix]) suffix++;
	return [
		...oldLines.slice(0, prefix).map((text): DiffLine => ({ kind: 'context', text })),
		...oldLines.slice(prefix, oldLines.length - suffix).map((text): DiffLine => ({ kind: 'removed', text })),
		...newLines.slice(prefix, newLines.length - suffix).map((text): DiffLine => ({ kind: 'added', text })),
		...oldLines.slice(oldLines.length - suffix).map((text): DiffLine => ({ kind: 'context', text })),
	];
}
/** Called inside Vault.process so the comparison and write are one operation. */
export function applyIfUnchanged(current: string, edit: ProposedEdit): string {
	if (current !== edit.before) throw new Error('Note changed since preview');
	return edit.content;
}
