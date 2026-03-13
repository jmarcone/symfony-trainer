interface FeedbackAlertProps {
  isCorrect: boolean;
  reason: string;
}

export function FeedbackAlert({ isCorrect, reason }: FeedbackAlertProps) {
  if (isCorrect) {
    return (
      <div className="mt-6 p-4 rounded-lg font-medium bg-green-900/30 text-green-400 border border-green-800">
        <strong>Correct!</strong> Exactly right.
      </div>
    );
  }

  return (
    <div className="mt-6 p-4 rounded-lg font-medium bg-red-900/30 text-red-400 border border-red-800">
      <strong>Incorrect.</strong>
      <span className="text-sm mt-1 block text-slate-300">
        Why it's wrong: {reason}
      </span>
    </div>
  );
}
