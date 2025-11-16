import SweetCard from './SweetCard.jsx';

const SweetList = ({ sweets, onPurchase, isAdmin = false }) => {
  if (sweets.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No sweets available.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {sweets.map((sweet) => (
        <SweetCard
          key={sweet._id}
          sweet={sweet}
          onPurchase={onPurchase}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  );
};

export default SweetList;

