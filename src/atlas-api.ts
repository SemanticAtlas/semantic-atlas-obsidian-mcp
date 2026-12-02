/** Version 1 of the in-process contract offered by Semantic Atlas. */
export const READ_API_DISCOVER = 'semantic-atlas:read-api-v1:discover';
export interface ReadApi {
	version: 1;
	status(): { phase: string; indexedNotes: number; ready: boolean };
	search(query: string, limit: number): Promise<{ path: string; score: number }[]>;
	related(path: string, limit: number): { path: string; score: number }[];
}
