"use client";

import React, { useState, useEffect } from "react";
import {
  Coffee,
  MapPin,
  Star,
  Award,
  Clock,
  Heart,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Search,
  Sparkles,
} from "lucide-react";

// ================== TYPES ==================
type Cafeteria = {
  id: number;
  name: string;
  city: string;
  nivel: "Básico" | "Especialidad";
  sellsTazaMaestra: boolean;
  description: string;
  recommendedCoffee: string;
  rating: number;
  image: string;
  favorites: number;
};

type Lesson = {
  title: string;
  content: string;
  question: string;
  options: { id: string; text: string; correct: boolean }[];
};

type View = "home" | "list" | "detail" | "lesson";

// ================== MOCK DATA ==================
// ================== MOCK DATA ==================
const MOCK_CAFETERIAS: Cafeteria[] = [
  {
    id: 1,
    name: "Café Cultura",
    city: "Bogotá",
    nivel: "Especialidad",
    sellsTazaMaestra: true,
    description: "Espacio acogedor con los mejores granos de Colombia",
    recommendedCoffee: "Geisha Natural - notas florales y cítricas",
    rating: 4.8,
    image: "☕",
    favorites: 243,
  },
  {
    id: 2,
    name: "El Buen Sorbo",
    city: "Bogotá",
    nivel: "Básico",
    sellsTazaMaestra: false,
    description: "Tradición y sabor en cada taza",
    recommendedCoffee: "Americano Tradicional",
    rating: 4.5,
    image: "🍵",
    favorites: 189,
  },
  {
    id: 3,
    name: "Aroma Premium",
    city: "Medellín",
    nivel: "Especialidad",
    sellsTazaMaestra: true,
    description: "Experiencia premium en cada sorbo",
    recommendedCoffee: "Bourbon Lavado - chocolate y caramelo",
    rating: 4.9,
    image: "☕",
    favorites: 312,
  },
  {
    id: 4,
    name: "La Taza Perfecta",
    city: "Cali",
    nivel: "Especialidad",
    sellsTazaMaestra: true,
    description: "Arte y pasión en cada preparación",
    recommendedCoffee: "Caturra Honey - dulce y afrutado",
    rating: 4.7,
    image: "🫖",
    favorites: 276,
  },
  {
    id: 5,
    name: "Famosa",
    city: "Pereira",
    nivel: "Especialidad",
    sellsTazaMaestra: true,
    description: "Café de autor con identidad pereirana",
    recommendedCoffee: "Castillo Lavado - balanceado y aromático",
    rating: 4.6,
    image: "☕",
    favorites: 198,
  },
  {
    id: 6,
    name: "2 Cosechas",
    city: "Pereira",
    nivel: "Especialidad",
    sellsTazaMaestra: true,
    description: "Del caficultor a la taza, con trazabilidad total",
    recommendedCoffee: "Blend de la casa - notas dulces",
    rating: 4.8,
    image: "🌱",
    favorites: 254,
  },
  {
    id: 7,
    name: "Barista",
    city: "Pereira",
    nivel: "Básico",
    sellsTazaMaestra: false,
    description: "Buen café para todos los días",
    recommendedCoffee: "Capuccino Clásico",
    rating: 4.4,
    image: "☕",
    favorites: 167,
  },
  {
    id: 8,
    name: "La Tartaleta",
    city: "Balboa",
    nivel: "Básico",
    sellsTazaMaestra: false,
    description: "Café y repostería artesanal",
    recommendedCoffee: "Latte Vainilla",
    rating: 4.5,
    image: "🥧",
    favorites: 142,
  },
];

const LESSON_DATA: Lesson = {
  title: "Experiencia Sensorial Básica",
  content:
    "Observa el color, huele los aromas y luego prueba identificando acidez, dulzor y amargor.",
  question: "¿Qué es lo primero que debes hacer al catar un café?",
  options: [
    { id: "a", text: "Tomarlo inmediatamente", correct: false },
    { id: "b", text: "Oler sus aromas", correct: true },
    { id: "c", text: "Agregar azúcar", correct: false },
    { id: "d", text: "Ver su color y textura", correct: false },
  ],
};

// ================== COMPONENTS ==================

type CafeListProps = {
  cafeterias: Cafeteria[];
  onCafeSelect: (cafe: Cafeteria) => void;
  searchCity: string;
  onBack: () => void;
  favorites: Set<number>;
  onToggleFavorite: (id: number) => void;
};

const CafeList = ({
  cafeterias,
  onCafeSelect,
  searchCity,
  onBack,
  favorites,
  onToggleFavorite,
}: CafeListProps) => {
  const [filter, setFilter] = useState<"all" | "Básico" | "Especialidad">(
    "all",
  );
  const [sortBy, setSortBy] = useState<"rating" | "favorites">("rating");

  const filteredAndSorted = cafeterias
    .filter((cafe) => filter === "all" || cafe.nivel === filter)
    .sort((a, b) => b[sortBy] - a[sortBy]);

  return (
    <section className="space-y-6 animate-fadeIn">
      {/* Header with back button */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          <ArrowLeft className="w-5 h-5 text-purple-600" />
        </button>
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Cafeterías {searchCity && `en ${searchCity}`}
        </h2>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-lg space-y-4">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-full transition-all ${
              filter === "all"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilter("Básico")}
            className={`px-4 py-2 rounded-full transition-all ${
              filter === "Básico"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Básico
          </button>
          <button
            onClick={() => setFilter("Especialidad")}
            className={`px-4 py-2 rounded-full transition-all ${
              filter === "Especialidad"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Especialidad
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setSortBy("rating")}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              sortBy === "rating"
                ? "bg-purple-100 text-purple-700 font-semibold"
                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Star className="w-4 h-4" />
            Mejor valorados
          </button>
          <button
            onClick={() => setSortBy("favorites")}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              sortBy === "favorites"
                ? "bg-purple-100 text-purple-700 font-semibold"
                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Heart className="w-4 h-4" />
            Más populares
          </button>
        </div>
      </div>

      {/* Cafe Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredAndSorted.map((cafe, index) => (
          <article
            key={cafe.id}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105 group cursor-pointer animate-slideUp"
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => onCafeSelect(cafe)}
          >
            {/* Image/Icon */}
            <div className="relative">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                {cafe.image}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(cafe.id);
                }}
                className="absolute top-0 right-0 p-2 rounded-full bg-white shadow-md hover:scale-110 transition-transform"
              >
                <Heart
                  className={`w-5 h-5 ${
                    favorites.has(cafe.id)
                      ? "fill-red-500 text-red-500"
                      : "text-gray-400"
                  }`}
                />
              </button>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-1">
              {cafe.name}
            </h3>

            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
              <MapPin className="w-4 h-4" />
              <span>{cafe.city}</span>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <span className="font-semibold text-yellow-700">
                  {cafe.rating}
                </span>
              </div>

              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${
                  cafe.nivel === "Especialidad"
                    ? "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {cafe.nivel}
              </span>
            </div>

            {cafe.sellsTazaMaestra && (
              <div className="flex items-center gap-2 text-sm font-medium text-green-600 mb-3">
                <Award className="w-4 h-4" />
                <span>Taza Maestra disponible</span>
              </div>
            )}

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Heart className="w-4 h-4" />
              <span>{cafe.favorites} personas les gusta</span>
            </div>

            <button className="mt-4 w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 font-semibold hover:shadow-lg transition-all hover:scale-105">
              Ver más detalles
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

type CafeDetailProps = {
  cafe: Cafeteria;
  onStartLesson: () => void;
  onBack: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

const CafeDetail = ({
  cafe,
  onStartLesson,
  onBack,
  isFavorite,
  onToggleFavorite,
}: CafeDetailProps) => {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    setShowAnimation(true);
  }, []);

  return (
    <section
      className={`max-w-2xl mx-auto space-y-6 ${showAnimation ? "animate-fadeIn" : "opacity-0"}`}
    >
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver a la lista
      </button>

      {/* Main Card */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white relative">
          <div className="text-7xl mb-4 animate-bounce">{cafe.image}</div>
          <h2 className="text-4xl font-bold mb-2">{cafe.name}</h2>
          <div className="flex items-center gap-2 text-purple-100">
            <MapPin className="w-5 h-5" />
            <span className="text-lg">{cafe.city}</span>
          </div>

          <button
            onClick={onToggleFavorite}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all hover:scale-110"
          >
            <Heart
              className={`w-6 h-6 ${
                isFavorite ? "fill-white text-white" : "text-white"
              }`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-xl">
              <Star className="w-6 h-6 fill-yellow-500 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">
                {cafe.rating}
              </div>
              <div className="text-xs text-gray-600">Valoración</div>
            </div>
            <div className="text-center p-4 bg-pink-50 rounded-xl">
              <Heart className="w-6 h-6 text-pink-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">
                {cafe.favorites}
              </div>
              <div className="text-xs text-gray-600">Favoritos</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <Award className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <div className="text-sm font-bold text-gray-800">
                {cafe.nivel}
              </div>
              <div className="text-xs text-gray-600">Nivel</div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <Coffee className="w-5 h-5 text-purple-600" />
              Sobre nosotros
            </h3>
            <p className="text-gray-600 leading-relaxed">{cafe.description}</p>
          </div>

          {/* Recommended Coffee */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-100">
            <h3 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Café recomendado
            </h3>
            <p className="text-purple-700 font-medium">
              {cafe.recommendedCoffee}
            </p>
          </div>

          {/* Taza Maestra Badge */}
          {cafe.sellsTazaMaestra && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border-2 border-green-200 flex items-center gap-3">
              <Award className="w-8 h-8 text-green-600" />
              <div>
                <p className="font-semibold text-green-900">
                  Taza Maestra Disponible
                </p>
                <p className="text-sm text-green-700">
                  Certificación de calidad premium
                </p>
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={onStartLesson}
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 font-bold text-lg hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <Clock className="w-5 h-5" />
            Aprende este café en 5 minutos
          </button>
        </div>
      </div>
    </section>
  );
};

type MicroLessonProps = {
  lesson: Lesson;
  onComplete: () => void;
  onBack: () => void;
};

const MicroLesson = ({ lesson, onComplete, onBack }: MicroLessonProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (optionId: string) => {
    setSelectedAnswer(optionId);
    setShowResult(true);
  };

  const isCorrect = lesson.options.find(
    (o) => o.id === selectedAnswer,
  )?.correct;

  return (
    <section className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver
      </button>

      <div className="bg-white rounded-3xl shadow-2xl p-8 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-block p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4">
            <Coffee className="w-12 h-12 text-purple-600" />
          </div>
          <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {lesson.title}
          </h3>
        </div>

        {/* Content */}
        <div className="bg-purple-50 p-6 rounded-2xl">
          <p className="text-gray-700 leading-relaxed text-lg">
            {lesson.content}
          </p>
        </div>

        {/* Question */}
        <div className="space-y-4">
          <p className="font-bold text-xl text-gray-800">{lesson.question}</p>

          {/* Options */}
          <div className="space-y-3">
            {lesson.options.map((option) => {
              const isSelected = selectedAnswer === option.id;
              const showCorrect = showResult && option.correct;
              const showIncorrect = showResult && isSelected && !option.correct;

              return (
                <button
                  key={option.id}
                  onClick={() => !showResult && handleAnswer(option.id)}
                  disabled={showResult}
                  className={`w-full text-left border-2 rounded-xl p-4 transition-all ${
                    showCorrect
                      ? "border-green-500 bg-green-50"
                      : showIncorrect
                        ? "border-red-500 bg-red-50"
                        : isSelected
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-purple-300 hover:bg-purple-50"
                  } ${showResult ? "cursor-not-allowed" : "cursor-pointer hover:scale-102"}`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        showCorrect || showIncorrect ? "font-semibold" : ""
                      }
                    >
                      {option.text}
                    </span>
                    {showCorrect && (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    )}
                    {showIncorrect && (
                      <XCircle className="w-6 h-6 text-red-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Message */}
        {showResult && (
          <div
            className={`p-6 rounded-2xl animate-slideUp ${
              isCorrect
                ? "bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200"
                : "bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200"
            }`}
          >
            <p
              className={`font-bold text-lg mb-2 ${isCorrect ? "text-green-800" : "text-red-800"}`}
            >
              {isCorrect ? "¡Correcto! 🎉" : "Intenta de nuevo 💪"}
            </p>
            <p className={isCorrect ? "text-green-700" : "text-red-700"}>
              {isCorrect
                ? "Has aprendido el primer paso para apreciar un buen café."
                : "Recuerda: observar y oler son los primeros pasos en la cata."}
            </p>
          </div>
        )}

        {/* Complete Button */}
        {showResult && (
          <button
            onClick={onComplete}
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 font-bold hover:shadow-xl transition-all hover:scale-105"
          >
            {isCorrect ? "Continuar" : "Volver al inicio"}
          </button>
        )}
      </div>
    </section>
  );
};

type HomeProps = {
  searchCity: string;
  setSearchCity: (value: string) => void;
  onSearch: () => void;
};

const Home = ({ searchCity, setSearchCity, onSearch }: HomeProps) => {
  const popularCities = ["Bogotá", "Medellín", "Cali", "Cartagena"];

  return (
    <section className="max-w-4xl mx-auto text-center space-y-12 animate-fadeIn">
      {/* Hero Section */}
      <div className="space-y-6">
        <div className="text-8xl animate-bounce">☕</div>
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
          Ruta del Buen Café
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Descubre las mejores cafeterías de Colombia y aprende a disfrutar cada
          sorbo como un experto
        </p>
      </div>

      {/* Search Card */}
      <div className="bg-white p-10 rounded-3xl shadow-2xl space-y-6">
        <div className="flex items-center gap-3 bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-2xl">
          <Search className="w-6 h-6 text-purple-600" />
          <input
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && onSearch()}
            placeholder="Busca tu ciudad..."
            className="flex-1 bg-transparent border-none outline-none text-lg placeholder-gray-400"
          />
        </div>

        <button
          onClick={onSearch}
          className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 font-bold text-lg hover:shadow-2xl transition-all hover:scale-105"
        >
          Explorar cafeterías
        </button>

        {/* Popular Cities */}
        <div className="space-y-3">
          <p className="text-sm text-gray-500">Ciudades populares:</p>
          <div className="flex gap-2 flex-wrap justify-center">
            {popularCities.map((city) => (
              <button
                key={city}
                onClick={() => {
                  setSearchCity(city);
                  setTimeout(onSearch, 100);
                }}
                className="px-4 py-2 bg-gray-100 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 rounded-full text-sm font-medium text-gray-700 hover:text-purple-700 transition-all hover:scale-105"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
          <MapPin className="w-12 h-12 text-purple-600 mx-auto mb-4" />
          <h3 className="font-bold text-gray-800 mb-2">Encuentra cafeterías</h3>
          <p className="text-sm text-gray-600">
            Explora los mejores lugares cerca de ti
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
          <Coffee className="w-12 h-12 text-pink-600 mx-auto mb-4" />
          <h3 className="font-bold text-gray-800 mb-2">Aprende a catar</h3>
          <p className="text-sm text-gray-600">
            Lecciones rápidas de 5 minutos
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
          <Award className="w-12 h-12 text-orange-600 mx-auto mb-4" />
          <h3 className="font-bold text-gray-800 mb-2">Taza Maestra</h3>
          <p className="text-sm text-gray-600">Descubre cafés certificados</p>
        </div>
      </div>
    </section>
  );
};

// ================== APP ==================
export default function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [searchCity, setSearchCity] = useState("");
  const [filteredCafeterias, setFilteredCafeterias] = useState<Cafeteria[]>([]);
  const [selectedCafe, setSelectedCafe] = useState<Cafeteria | null>(null);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const handleSearch = () => {
    const filtered = searchCity.trim()
      ? MOCK_CAFETERIAS.filter((cafe) =>
          cafe.city.toLowerCase().includes(searchCity.toLowerCase()),
        )
      : MOCK_CAFETERIAS;
    setFilteredCafeterias(filtered);
    setCurrentView("list");
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-orange-50 px-4 py-10">
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.4s ease-out;
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>

      {currentView === "home" && (
        <Home
          searchCity={searchCity}
          setSearchCity={setSearchCity}
          onSearch={handleSearch}
        />
      )}

      {currentView === "list" && (
        <CafeList
          cafeterias={filteredCafeterias}
          searchCity={searchCity}
          onCafeSelect={(cafe) => {
            setSelectedCafe(cafe);
            setCurrentView("detail");
          }}
          onBack={() => setCurrentView("home")}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {currentView === "detail" && selectedCafe && (
        <CafeDetail
          cafe={selectedCafe}
          onStartLesson={() => setCurrentView("lesson")}
          onBack={() => setCurrentView("list")}
          isFavorite={favorites.has(selectedCafe.id)}
          onToggleFavorite={() => toggleFavorite(selectedCafe.id)}
        />
      )}

      {currentView === "lesson" && (
        <MicroLesson
          lesson={LESSON_DATA}
          onComplete={() => setCurrentView("home")}
          onBack={() => setCurrentView("detail")}
        />
      )}
    </main>
  );
}
