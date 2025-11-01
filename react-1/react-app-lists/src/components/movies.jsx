export default function Movie({ movieObj, index }) {
  return (
    <div className="col">
      {movieObj.is_active && (
        <div className="movie card position-relative">
          <img src={"/img/" + movieObj.image} alt="" className="card-img-top" />
          <div className="card-body">
            <h3 className="h5 card-title">{movieObj.title}</h3>
            <p className="card-text mb-0">{movieObj.descipton}</p>
            {movieObj.is_new && (
              <span className="badge bg-danger position-absolute top-0 end-0 m-2">
                New
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
