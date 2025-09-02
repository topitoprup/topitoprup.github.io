import { useState, useEffect } from "react";
import { Wheel } from "react-custom-roulette";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const data = [
  { option: "-10%" },
  { option: "Cadeau mystère" },
  { option: "-20%" },
  { option: "Merci de votre avis !" },
  { option: "-5%" },
  { option: "Livraison gratuite" },
];

export default function Concours() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [clickedReview, setClickedReview] = useState(false);
  const [playedEmails, setPlayedEmails] = useState<string[]>([]);

  // Charger les emails joués depuis localStorage au montage
  useEffect(() => {
    const stored = localStorage.getItem("playedEmails");
    if (stored) {
      try {
        setPlayedEmails(JSON.parse(stored));
      } catch {
        setPlayedEmails([]);
      }
    }
  }, []);

  // Sauvegarder les emails joués à chaque mise à jour
  useEffect(() => {
    localStorage.setItem("playedEmails", JSON.stringify(playedEmails));
  }, [playedEmails]);

  const handleForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return alert("Merci de remplir le formulaire.");
    if (!clickedReview) return alert("Merci de cliquer sur le bouton pour laisser un avis Google.");
    if (playedEmails.includes(email)) return alert("Vous avez déjà participé avec cet email.");
    // Ici tu pourrais envoyer à ta base de données (Firebase, Supabase, etc.)
    setStep(2);
  };

  const handleSpin = () => {
    const newPrizeNumber = Math.floor(Math.random() * data.length);
    setPrizeNumber(newPrizeNumber);
    setMustSpin(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">🎉 Jeu Concours Avis Google</CardTitle>
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
                Pour participer :
                <br />
                1. Cliquez ci-dessous pour laisser un avis sur Google.
                <br />
                2. Remplissez le formulaire pour valider votre participation.
              </p>
              <a
                href="https://www.google.com/maps/place/" // 🔗 Remplace par ton lien Google Maps
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setClickedReview(true)}
                className="block text-center text-indigo-600 underline mb-4"
              >
                👉 Laisser un avis Google
              </a>
              <form onSubmit={handleForm} className="grid gap-3">
                <Input placeholder="Votre nom" value={name} onChange={(e) => setName(e.target.value)} />
                <Input placeholder="Votre email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Button type="submit" disabled={!clickedReview}>Valider et jouer</Button>
              </form>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6">
              <Wheel
                mustStartSpinning={mustSpin}
                prizeNumber={prizeNumber}
                data={data}
                backgroundColors={["#6366f1", "#8b5cf6", "#ec4899", "#06b6d4"]}
                textColors={["#ffffff"]}
                onStopSpinning={() => {
                  setMustSpin(false);
                  setResult(data[prizeNumber].option);
                  setPlayedEmails((prev) => [...prev, email]);
                  setStep(3);
                }}
              />
              <Button onClick={handleSpin} disabled={mustSpin}>
                🎡 Lancer la roue
              </Button>
            </motion.div>
          )}

          {step === 3 && result && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <h2 className="text-xl font-semibold mb-4">Bravo {name} 🎊</h2>
              <p className="text-lg">Vous avez gagné : <span className="font-bold text-indigo-600">{result}</span></p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Merci pour votre avis ! Nous vous recontacterons à {email} si nécessaire.
              </p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
