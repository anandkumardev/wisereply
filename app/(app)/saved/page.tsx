import { SavedList } from "@/components/saved/saved-list";

export const metadata = {
  title:"Saved Replies",
};

export default function SavedPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Saved Replies</h1>
        <p className="text-sm text-gray-500 mt-0.5">Quickly reuse your best replies</p>
      </div>

      <SavedList />
    </div>
  );
}