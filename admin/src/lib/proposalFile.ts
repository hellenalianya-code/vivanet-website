import { downloadFile } from './api';
import type { Tender } from './types';

/** The Word file for a tender: the tailored draft from storage, or a template draft built in the browser. */
export async function getProposalFile(t: Tender, tailored: boolean): Promise<{ blob: Blob; name: string }> {
  if (tailored && t.proposal_path) {
    return { blob: await downloadFile('proposals', t.proposal_path), name: t.proposal_path.split('/').pop()! };
  }
  const { buildProposal, proposalFileName } = await import('./proposal');
  return { blob: await buildProposal(t), name: proposalFileName(t) };
}
