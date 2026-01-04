import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const TopDentists = () => {
  const navigate = useNavigate();
  const { dentists } = useContext(AppContext);

  return (
    <section id="top-dentists" className="my-16 text-center px-4 sm:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
        Eng yaxshi Stomatologlar
      </h2>
      <p className="text-secondary max-w-3xl mx-auto mb-10 text-base sm:text-lg">
        Ajoyib yordam ko'rsatishga bag'ishlangan eng yuqori reytingga ega
        stomatologlarimiz bilan tanishing. Ularning har biri sizning eng yaxshi
        tabassumingizni ta'minlash uchun tajriba, hamdardlik va mahoratga ega.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
        {dentists.slice(0, 8).map((dentist, index) => (
          <li
            key={index}
            onClick={() => navigate(`/appointment/${dentist._id}`)}
            className="cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all w-full max-w-xs border border-gray-100 hover:border-thirdary/50"
          >
            <img
              src={dentist.image}
              alt={dentist.name}
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {dentist.name}
              </h3>
              <p className="text-gray-500 text-sm">{dentist.speciality}</p>
            </div>
          </li>
        ))}
      </ul>
      <button
        onClick={() => navigate("/dentists")}
        className="mt-10 px-6 sm:px-8 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
      >
        Barcha Stomatologlarni ko'rish
      </button>
    </section>
  );
};

export default TopDentists;
