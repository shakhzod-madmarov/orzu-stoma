import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const specialityList = [
  "Ayol Stomatolog",
  "Terapevtik stomatologiya (Tish terapevti)",
  "Ortodontiya",
  "Ortopedik stomatologiya",
  "Jarrohlik stomatologiya (Stomatolog-xirurgiya)",
  "Parodontologiya",
  "Bolalar stomatologiyasi (Pedodontiya)",
  "Implantologiya",
  "Estetik stomatologiya",
  "Rentgenologiya",
];

const normalize = (s = "") => s.toString().trim().toLowerCase();

const Dentists = () => {
  const { speciality: specialityParam } = useParams();
  const navigate = useNavigate();
  const { dentists } = useContext(AppContext);

  const decodedParam = specialityParam
    ? decodeURIComponent(specialityParam)
    : "";

  const [selectedSpeciality, setSelectedSpeciality] = useState(decodedParam);
  const [filteredDentists, setFilteredDentists] = useState(dentists || []);

  useEffect(() => {
    const param = specialityParam ? decodeURIComponent(specialityParam) : "";
    setSelectedSpeciality(param);
    if (param) {
      if (normalize(param) === normalize("Ayol Stomatolog")) {
        setFilteredDentists(
          (dentists || []).filter((d) => d.gender === "female")
        );
      } else {
        setFilteredDentists(
          (dentists || []).filter(
            (d) => d.speciality && normalize(d.speciality) === normalize(param)
          )
        );
      }
    } else {
      setFilteredDentists(dentists || []);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [specialityParam, dentists]);

  const navigateToSpeciality = (spec) => {
    if (!spec) {
      navigate("/dentists");
    } else {
      navigate(`/dentists/${encodeURIComponent(spec)}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 my-10">
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
          {selectedSpeciality
            ? `${selectedSpeciality} yonilishi uchun Stomatologlar`
            : "Hamma Stomatologlar"}
        </h1>
        <p className="text-gray-500 text-sm sm:text-base mt-2">
          Bizning tajribali stomatologlarimiz bilan tanishing va
          uchrashuvingizni osongina rejalashtiring.
        </p>
      </header>
      <div className="flex flex-col md:flex-row gap-6 md:gap-8">
        <div className="md:hidden">
          <label htmlFor="spec-select" className="sr-only">
            Mutaxassislik bo'yicha filtrlash
          </label>
          <select
            id="spec-select"
            value={selectedSpeciality}
            onChange={(e) => navigateToSpeciality(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-md p-2 text-sm"
          >
            <option value="">Hamma Stomatologlar</option>
            {specialityList.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <aside className="hidden md:block md:w-1/4">
          <div className="bg-white p-4 rounded-lg shadow-sm md:sticky md:top-20">
            <h2 className="font-semibold mb-4 text-lg">Mutaxassisliklar</h2>
            <ul className="space-y-2">
              <li
                className={`cursor-pointer px-3 py-2 rounded-md transition text-sm ${
                  !selectedSpeciality
                    ? "bg-thirdary text-white font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => navigateToSpeciality("")}
              >
                Hamma Stomatologlar
              </li>
              {specialityList.map((spec) => {
                const active =
                  normalize(selectedSpeciality) === normalize(spec);
                return (
                  <li
                    key={spec}
                    onClick={() => navigateToSpeciality(spec)}
                    className={`cursor-pointer px-3 py-2 rounded-md transition text-sm ${
                      active
                        ? "bg-thirdary text-white font-semibold"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {spec}
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
        <main className="md:w-3/4">
          {filteredDentists.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-gray-500">
                Bu mutaxassislik bo'yicha stomatologlar topilmadi.
              </p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDentists.map((dentist) => (
                <li
                  key={dentist._id}
                  className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center text-center hover:shadow-xl transition w-full h-[28rem] sm:h-[30rem] md:h-[32rem] lg:h-[34rem] flex-shrink-0"
                >
                  <div className="w-full flex flex-col items-center">
                    <div className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden mb-4">
                      <img
                        src={dentist.image}
                        alt={dentist.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-2 flex-1 flex flex-col items-center">
                      <h3 className="font-semibold text-lg sm:text-xl mb-1">
                        {dentist.name}
                      </h3>
                      <p className="text-gray-500 text-sm sm:text-base mb-3">
                        {dentist.speciality}
                      </p>
                      {dentist.description && (
                        <p className="text-gray-600 text-sm mb-3 line-clamp-4">
                          {dentist.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <Link
                    to={`/appointment/${dentist._id}`}
                    className="mt-auto w-full bg-primary text-white px-4 py-3 rounded-md hover:bg-secondary transition text-center font-medium"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    Uchrashuv Belgilash
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dentists;
