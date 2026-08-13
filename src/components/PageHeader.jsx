function PageHeader({
  label,
  title,
  description,
}) {
  return (
    <div className="text-center max-w-3xl mx-auto">

      {label && (
        <p className="text-blue-600 font-semibold tracking-wide">
          {label}
        </p>
      )}

      <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
        {title}
      </h1>

      {description && (
        <p className="text-gray-600 text-lg mt-4 leading-relaxed">
          {description}
        </p>
      )}

    </div>
  );
}

export default PageHeader;