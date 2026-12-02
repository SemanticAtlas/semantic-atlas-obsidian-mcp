import { describe, expect, it } from 'vitest';
import { applyIfUnchanged, editDiff } from '../src/edits';

describe('reviewed edits', () => {
	it('shows removed and added lines and keeps surrounding context', () => {
		expect(editDiff('one\nold\nend', 'one\nnew\nend')).toEqual([
			{ kind: 'context', text: 'one' }, { kind: 'removed', text: 'old' },
			{ kind: 'added', text: 'new' }, { kind: 'context', text: 'end' },
		]);
	});
	it('refuses to overwrite a note changed since review', () => {
		const edit = { path: 'a.md', before: 'old', content: 'new' };
		expect(applyIfUnchanged('old', edit)).toBe('new');
		expect(() => applyIfUnchanged('different', edit)).toThrow('Note changed');
	});
});
