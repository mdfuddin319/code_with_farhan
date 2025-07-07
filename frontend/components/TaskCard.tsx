export default function TaskCard({ task }: any) {
  return (
    <div className="p-4 bg-white rounded shadow flex justify-between">
      <div>
        <h3 className="font-bold">{task.title}</h3>
        <p className="text-sm text-gray-600">{task.description}</p>
      </div>
      <span className="text-sm text-red-600 font-medium">
        Priority: {task.priority_score?.toFixed(1)}
      </span>
    </div>
  );
}
