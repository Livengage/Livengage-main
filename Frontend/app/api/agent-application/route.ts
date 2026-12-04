import { handleSubmissionPost } from '@/lib/submissions';

export async function POST(request: Request) {
  return handleSubmissionPost(request, {
    strapiCollection: 'agent-submissions',
    subjectPrefix: 'New Agent Application',
    introLabel: 'Agent Application',
  });
}
