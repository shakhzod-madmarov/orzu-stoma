import header_img from "./header_img.jpg";
import profile_pic from "./profile_pic.jpg";
import logo from "./logo.png";
import doc1 from "./doc1.png";
import doc2 from "./doc2.png";
import doc3 from "./doc3.png";
import doc4 from "./doc4.png";
import doc5 from "./doc5.png";
import doc6 from "./doc6.png";
import doc7 from "./doc7.png";
import doc8 from "./doc8.png";
import doc9 from "./doc9.png";
import doc10 from "./doc10.png";
import doc11 from "./doc11.png";
import doc12 from "./doc12.png";
import doc13 from "./doc13.png";
import doc14 from "./doc14.png";
import doc15 from "./doc15.png";

import Female_dentistry from "./Female_dentistry.webp";
import Therapeutic_dentistry from "./Therapeutic-dentistry.webp";
import Orthodontist_dentistry from "./orthodontist-dentistry.png";
import Orthopedic_dentistry from "./orthopedic-dentistry.png";
import Surgery_denistry from "./surgery_denistry.png";
import Parodontologia_dentistry from "./Parodontologia-dentistry.png";
import Pedodontics_dentistry from "./Pedodontics_dentistry.jpg";
import Implantology_dentistry from "./Implantology_dentistry.png";
import Aesthetic_dentistry from "./Aesthetic_dentistry.png";
import Radiology_dentistry from "./Radiology_dentistry.png";

export const assets = {
  header_img,
  logo,
  profile_pic,
};

export const specialityData = [
  {
    speciality: "Ayol Stomatolog",
    image: Female_dentistry,
  },
  {
    speciality: "Terapevtik stomatologiya (Tish terapevti)",
    image: Therapeutic_dentistry,
  },
  {
    speciality: "Ortodontiya",
    image: Orthodontist_dentistry,
  },
  {
    speciality: "Ortopedik stomatologiya",
    image: Orthopedic_dentistry,
  },
  {
    speciality: "Jarrohlik stomatologiya (Stomatolog-xirurgiya)",
    image: Surgery_denistry,
  },
  {
    speciality: "Parodontologiya",
    image: Parodontologia_dentistry,
  },
  {
    speciality: "Bolalar stomatologiyasi (Pedodontiya)",
    image: Pedodontics_dentistry,
  },
  {
    speciality: "Implantologiya",
    image: Implantology_dentistry,
  },
  {
    speciality: "Estetik stomatologiya",
    image: Aesthetic_dentistry,
  },
  {
    speciality: "Rentgenologiya",
    image: Radiology_dentistry,
  },
];

export const dentists = [
  {
    _id: "doc1",
    name: "Dr. Azizbek Karimov",
    gender: "male",
    image: doc1,
    speciality: "Terapevtik stomatologiya (Tish terapevti)",
    degree: "Tibbiyot doktori",
    experience: "4 yil tajriba",
    about:
      "Dr. Azizbek Karimov bemorlariga sifatli tibbiy xizmat ko‘rsatish, profilaktika, erta tashxis va samarali davolash usullarini qo‘llashga katta e’tibor beradi.",
    fees: 150000,
  },
  {
    _id: "doc2",
    name: "Dr. Malika Nurmetova",
    gender: "female",
    image: doc2,
    speciality: "Ortodontiya",
    degree: "Tibbiyot doktori",
    experience: "3 yil tajriba",
    about:
      "Dr. Malika tishlarning to‘g‘ri joylashuvi va chiroyli tabassumni ta’minlash bo‘yicha mutaxassis. U zamonaviy ortodontik apparatlar bilan ishlaydi.",
    fees: 180000,
  },
  {
    _id: "doc3",
    name: "Dr. Shahzod Sattorov",
    gender: "male",
    image: doc3,
    speciality: "Terapevtik stomatologiya (Tish terapevti)",
    degree: "Tibbiyot doktori",
    experience: "1 yil tajriba",
    about:
      "Dr. Shahnoza tish og‘rig‘i, karies va boshqa terapevtik muammolarni aniqlash va davolashda katta e’tibor bilan yondashadi.",
    fees: 120000,
  },
  {
    _id: "doc4",
    name: "Dr. Sardor Rahimov",
    gender: "male",
    image: doc4,
    speciality: "Ortopedik stomatologiya",
    degree: "Tibbiyot doktori",
    experience: "2 yil tajriba",
    about:
      "Dr. Sardor protezlash, tish tiklash va og‘iz bo‘shlig‘ining funksiyasini qayta tiklash bo‘yicha mutaxassis.",
    fees: 160000,
  },
  {
    _id: "doc5",
    name: "Dr. Dilshoda Qodirova",
    gender: "female",
    image: doc5,
    speciality: "Jarrohlik stomatologiya (Stomatolog-xirurgiya)",
    degree: "Tibbiyot doktori",
    experience: "4 yil tajriba",
    about:
      "Dr. Dilshoda murakkab tish olib tashlash, implantatsiya va og‘iz bo‘shlig‘i jarrohlik amaliyotlari bo‘yicha tajribaga ega.",
    fees: 200000,
  },
  {
    _id: "doc6",
    name: "Dr. Javohir Usmonov",
    gender: "male",
    image: doc6,
    speciality: "Ortopedik stomatologiya",
    degree: "Tibbiyot doktori",
    experience: "4 yil tajriba",
    about:
      "Dr. Javohir zamonaviy texnologiyalar yordamida tish protezlari va estetik tiklash ishlarini olib boradi.",
    fees: 170000,
  },
  {
    _id: "doc7",
    name: "Dr. Sherzod Tursunov",
    gender: "male",
    image: doc7,
    speciality: "Jarrohlik stomatologiya (Stomatolog-xirurgiya)",
    degree: "Tibbiyot doktori",
    experience: "4 yil tajriba",
    about:
      "Dr. Sherzod og‘iz bo‘shlig‘i jarrohlik amaliyotlarida katta tajribaga ega, u har bir bemor bilan alohida yondashuv asosida ishlaydi.",
    fees: 200000,
  },
  {
    _id: "doc8",
    name: "Dr. Diyorbek G‘aniev",
    gender: "male",
    image: doc8,
    speciality: "Parodontologiya",
    degree: "Tibbiyot doktori",
    experience: "3 yil tajriba",
    about:
      "Dr. Diyorbek milk kasalliklarini davolash va parodont to‘qimalarini tiklashda zamonaviy usullarni qo‘llaydi.",
    fees: 160000,
  },
  {
    _id: "doc9",
    name: "Dr. Mohira Ismoilova",
    gender: "female",
    image: doc9,
    speciality: "Bolalar stomatologiyasi (Pedodontiya)",
    degree: "Tibbiyot doktori",
    experience: "1 yil tajriba",
    about:
      "Dr. Mohira bolalar tish salomatligi bo‘yicha mutaxassis bo‘lib, yosh bemorlar bilan do‘stona muhitda ishlaydi.",
    fees: 130000,
  },
  {
    _id: "doc10",
    name: "Dr. Bobur Raxmonov",
    gender: "male",
    image: doc10,
    speciality: "Implantologiya",
    degree: "Tibbiyot doktori",
    experience: "2 yil tajriba",
    about:
      "Dr. Bobur tish implantatsiyasi va og‘iz bo‘shlig‘ining estetik tiklanishi sohasida faoliyat yuritadi.",
    fees: 180000,
  },
  {
    _id: "doc11",
    name: "Dr. Kamola Hamidova",
    gender: "female",
    image: doc11,
    speciality: "Bolalar stomatologiyasi (Pedodontiya)",
    degree: "Tibbiyot doktori",
    experience: "4 yil tajriba",
    about:
      "Dr. Kamola bolalar uchun xavfsiz va og‘riqsiz stomatologik muolajalar o‘tkazishda tajribali mutaxassis.",
    fees: 150000,
  },
  {
    _id: "doc12",
    name: "Dr. Islom Abdurahmonov",
    gender: "male",
    image: doc12,
    speciality: "Estetik stomatologiya",
    degree: "Tibbiyot doktori",
    experience: "4 yil tajriba",
    about:
      "Dr. Islom tabassumni yanada jozibador qilish uchun oqartirish, laminatsiya va boshqa estetik usullarni qo‘llaydi.",
    fees: 190000,
  },
  {
    _id: "doc13",
    name: "Dr. Nilufar Xolmatova",
    gender: "female",
    image: doc13,
    speciality: "Estetik stomatologiya",
    degree: "Tibbiyot doktori",
    experience: "4 yil tajriba",
    about:
      "Dr. Nilufar bemorlarga tabiiy va chiroyli tabassum hadya etish uchun zamonaviy estetik texnologiyalar bilan ishlaydi.",
    fees: 200000,
  },
  {
    _id: "doc14",
    name: "Dr. Umid Karimov",
    gender: "male",
    image: doc14,
    speciality: "Rentgenologiya",
    degree: "Tibbiyot doktori",
    experience: "3 yil tajriba",
    about:
      "Dr. Umid tish rentgen diagnostikasi bo‘yicha mutaxassis. U kasalliklarni aniq aniqlash uchun ilg‘or texnologiyalardan foydalanadi.",
    fees: 160000,
  },
  {
    _id: "doc15",
    name: "Dr. Ziyoda G‘ulomova",
    gender: "female",
    image: doc15,
    speciality: "Rentgenologiya",
    degree: "Tibbiyot doktori",
    experience: "1 yil tajriba",
    about:
      "Dr. Ziyoda og‘iz bo‘shlig‘i rentgen tasvirlarini tahlil qilish va tashxis qo‘yish bo‘yicha yosh, ammo iste’dodli mutaxassis.",
    fees: 120000,
  },
];
