// Runs one page of a mongoose find query and wraps it in the API's pagination envelope.
const paginate = async (query, { page, perPage }) => {
  const [totalItems, data] = await Promise.all([
    query.model.countDocuments(query.getFilter()),
    query.skip((page - 1) * perPage).limit(perPage),
  ]);
  const totalPages = Math.ceil(totalItems / perPage);
  return { data, page, perPage, totalItems, totalPages, hasNextPage: page < totalPages };
};

module.exports = paginate;
