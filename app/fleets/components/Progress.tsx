type ProgressBarProps = {
  percent: number; // 0 - 100
};

export default function ProgressBar({ percent }: ProgressBarProps) {
  return (
    <div className="w-full h-2 bg-gray-200 rounded overflow-hidden">
      <div
        className="h-full bg-brand-black transition-all duration-300 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
