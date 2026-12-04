function Card({ children }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {children}
    </div>
  );
}

export default Card;
