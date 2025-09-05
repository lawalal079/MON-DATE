export default function Badge({ children }) {
  return (
    <span className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">{children}</span>
  );
}
