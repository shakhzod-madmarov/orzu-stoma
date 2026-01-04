import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const MyAppointments = () => {
  const { dentists } = useContext(AppContext);

  const handleCancel = (id) => {
    alert(`Uchrashuv bekor qilindi (ID: ${id})`);
  };

  const handlePay = (id) => {
    alert(`To‘lov amalga oshirildi (ID: ${id})`);
  };

  if (!dentists || dentists.length === 0) {
    return (
      <>
        <header className="py-6 text-center bg-primary/10">
          <h1 className="text-3xl font-bold text-primary">
            Mening Uchrashuvlarim
          </h1>
        </header>
        <main className="py-10 text-center text-gray-600">
          Sizda hozircha uchrashuvlar mavjud emas.
        </main>
      </>
    );
  }

  return (
    <>
      <header className="py-6 text-center bg-primary/10">
        <h1 className="text-3xl font-bold text-primary">
          Mening Uchrashuvlarim
        </h1>
      </header>
      <main className="max-w-5xl mx-auto py-10 px-4">
        <ul className="grid gap-6">
          {dentists.slice(0, 5).map((dentist, index) => (
            <li
              key={index}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 bg-white rounded-2xl shadow border border-grayLight hover:shadow-md transition"
            >
              <div className="flex-shrink-0">
                <img
                  src={dentist.image}
                  alt={`${dentist.name} profili`}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-primary"
                />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-xl font-semibold text-grayDark">
                  {dentist.name}
                </h2>
                <p className="text-grayDark">{dentist.speciality}</p>
                <p className="text-grayDark mt-1">
                  <span className="font-medium">Sana:</span> {dentist.day}{" "}
                  <span className="font-medium">Vaqt:</span> {dentist.time}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mt-3 sm:mt-0">
                <button
                  onClick={() => handleCancel(index)}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                >
                  Bekor qilish
                </button>
                <button
                  onClick={() => handlePay(index)}
                  className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
                >
                  To‘lash
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
};

export default MyAppointments;
