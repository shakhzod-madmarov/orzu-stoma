import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Appointment = () => {
  const { dentistId } = useParams();
  const { dentists } = useContext(AppContext);

  const [selectedDentist, setSelectedDentist] = useState(null);
  const [weekSlots, setWeekSlots] = useState([]);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedTime, setSelectedTime] = useState("");

  const weekdayNamesUz = [
    "Dushanba",
    "Seshanba",
    "Chorshanba",
    "Payshanba",
    "Juma",
    "Shanba",
    "Yakshanba",
  ];

  const weekdayShortUz = {
    1: "Du",
    2: "Se",
    3: "Ch",
    4: "Pa",
    5: "Ju",
    6: "Sh",
    0: "Ya",
  };

  const pad2 = (n) => String(n).padStart(2, "0");

  const generateSlots = () => {
    const now = new Date();
    const newWeekSlots = [];

    for (let i = 0; i < 7; i++) {
      const day = new Date();
      day.setDate(now.getDate() + i);
      day.setHours(0, 0, 0, 0);

      const endOfDay = new Date(day);
      endOfDay.setHours(23, 30, 0, 0);

      const pointer = new Date(day);
      const slotsForDay = [];

      const minTimeToday = new Date(now.getTime() + 2 * 60 * 60 * 1000);

      while (pointer <= endOfDay) {
        const isToday =
          day.getDate() === now.getDate() &&
          day.getMonth() === now.getMonth() &&
          day.getFullYear() === now.getFullYear();

        if (!isToday || pointer >= minTimeToday) {
          const time =
            pad2(pointer.getHours()) + ":" + pad2(pointer.getMinutes());
          slotsForDay.push({ datetime: new Date(pointer), time });
        }
        pointer.setMinutes(pointer.getMinutes() + 30);
      }
      newWeekSlots.push(slotsForDay);
    }
    setWeekSlots(newWeekSlots);
  };

  useEffect(() => {
    const found = dentists.find((d) => d._id === dentistId);
    setSelectedDentist(found || null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [dentists, dentistId]);

  useEffect(() => {
    if (selectedDentist) generateSlots();
  }, [selectedDentist]);

  if (!selectedDentist) {
    return (
      <div className="flex justify-center items-center h-96">
        <p className="text-gray-500 text-lg">Maʼlumot yuklanmoqda...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
      <div className="flex flex-col md:flex-row bg-gradient-to-br from-white to-gray-50 shadow-lg rounded-2xl overflow-hidden border border-gray-100">
        <aside className="md:w-1/3 flex justify-center items-center bg-gray-100 p-6">
          <img
            src={selectedDentist.image}
            alt={selectedDentist.name}
            className="w-56 h-56 object-cover rounded-full shadow-md border-4 border-white"
          />
        </aside>
        <header className="md:w-2/3 p-6 md:p-10 flex flex-col justify-between">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">
            {selectedDentist.name}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base mb-4">
            {selectedDentist.degree && (
              <span className="font-semibold">{selectedDentist.degree}</span>
            )}
            {selectedDentist.speciality && (
              <>
                {" "}
                • <span>{selectedDentist.speciality}</span>
              </>
            )}
          </p>
          <p className="text-gray-500 text-sm sm:text-base mb-3">
            Tajriba:{" "}
            <span className="font-medium text-gray-700">
              {selectedDentist.experience}
            </span>
          </p>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-6">
            {selectedDentist.about ||
              "Malakali stomatolog, bemorlar uchun yuqori sifatli davolashni taʼminlaydi."}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4 pt-4 border-t border-gray-200">
            <p className="text-gray-700 text-lg sm:text-xl font-semibold">
              Uchrashuv narxi:{" "}
              <span className="text-primary">{selectedDentist.fees} soʻm</span>
            </p>
          </div>
        </header>
      </div>
      <main>
        <section className="mt-10 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-semibold text-primary mb-6">
            Uchrashuv vaqtini tanlang
          </h2>
          <div className="flex gap-2 overflow-x-auto pb-3">
            {weekSlots.map((daySlots, dayIndex) => {
              if (!daySlots.length) return null;
              const date = daySlots[0].datetime;
              const dayNum = pad2(date.getDate());
              const monthNum = pad2(date.getMonth() + 1);
              const yearNum = date.getFullYear();
              const weekdayShort = weekdayShortUz[date.getDay()];

              return (
                <button
                  type="button"
                  key={dayIndex}
                  onClick={() => {
                    setSelectedDayIndex(dayIndex);
                    setSelectedTime("");
                  }}
                  className={`flex flex-col items-center px-4 py-2 rounded-lg text-sm font-medium min-w-[90px] transition ${
                    selectedDayIndex === dayIndex
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <span>{weekdayShort}</span>
                  <span className="text-xs">
                    {dayNum}/{monthNum}/{yearNum}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 mt-6 max-h-[400px] overflow-y-auto pr-1">
            {weekSlots[selectedDayIndex]?.map((slot, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setSelectedTime(slot.time)}
                className={`py-2 px-3 text-sm rounded-lg border transition text-center ${
                  selectedTime === slot.time
                    ? "bg-primary text-white border-primary"
                    : "bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
                }`}
              >
                {slot.time}
              </button>
            ))}
          </div>
          {selectedTime && (
            <div className="text-center mt-8">
              {(() => {
                const selectedDate = weekSlots[selectedDayIndex][0].datetime;
                const weekdayFull =
                  weekdayNamesUz[(selectedDate.getDay() + 6) % 7]; // Monday start
                const day = pad2(selectedDate.getDate());
                const month = pad2(selectedDate.getMonth() + 1);
                const year = selectedDate.getFullYear();
                const formattedDate = `${day}/${month}/${year}`;

                return (
                  <button
                    type="submit"
                    className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-secondary transition shadow-md"
                    onClick={() =>
                      alert(
                        `Siz ${weekdayFull}, ${formattedDate} kuni soat ${selectedTime} da uchrashuvni bron qildingiz!`
                      )
                    }
                  >
                    Tasdiqlash ({weekdayFull}, {selectedTime})
                  </button>
                );
              })()}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Appointment;
