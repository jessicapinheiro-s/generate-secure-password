'use client';
import ModalNotificacao from "@/componentes/modal";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaRegCopy } from "react-icons/fa";
import { TbLockPassword } from "react-icons/tb";
import { TfiReload } from "react-icons/tfi";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [formValues, setFormValues] = useState({
    passwordLength: 6,
    uppercaseLetters: false,
    lowercaseLetters: false,
    numbers: false,
    specialSymbols: false,
  });

  const [generatedPassword, setGeneratedPassword] = useState<string>('');
  const [modal, setOpenModal] = useState<boolean>(false);
  const router = useRouter();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name, type, checked, value
    } = event.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const sortearValor = (arr: string[]): string => {
    const index = Math.floor(Math.random() * arr.length);

    return arr[index];
  }

  const proncessarSenha = () => {
    if (!formValues.lowercaseLetters && !formValues.specialSymbols && !formValues.uppercaseLetters && !formValues.numbers) return;

    const arrNumBase = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    const arrLetrasBase = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
    const arrLetrasBaseMaiusculas = [
      "A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
      "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
      "U", "V", "W", "X", "Y", "Z"
    ];
    const arrCarcEspeciais = `!@#$%^&*()_+-=[]{}|;:'",.<>?/\\\``.split("");

    const objBaseToParam = [
      {
        required: formValues.numbers,
        valueParm: arrNumBase
      },
      {
        required: formValues.lowercaseLetters,
        valueParm: arrLetrasBase
      },
      {
        required: formValues.uppercaseLetters,
        valueParm: arrLetrasBaseMaiusculas
      },
      {
        required: formValues.specialSymbols,
        valueParm: arrCarcEspeciais
      }
    ]

    const arrParametrosAserConsiderados = objBaseToParam.filter(item => item.required);
    const unionParamConsiderados = arrParametrosAserConsiderados.map(item => item.valueParm).reduce((prev, current) => [...prev, ...current], []);

    let password = '';

    for (let i = 0; i < formValues.passwordLength; i++) {
      const valorSorteado = sortearValor(unionParamConsiderados);
      password += valorSorteado;
    }

    setGeneratedPassword(password);
  }

  function pasteText() {
    navigator.clipboard.writeText(generatedPassword);
    console.log(`modal ${modal}`);
    setOpenModal(true);
  }

  function redirectUser(routerTo: string) {
    router.replace(routerTo);
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4 md:p-10">

      {!generatedPassword && (
        <section className="w-full flex items-center justify-center">
          <form
            title="Generate a secure password"
            className="w-full max-w-xl bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl border border-gray-100 px-8 py-10 flex flex-col gap-8"
          >
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="flex flex-row justify-center">
                <div className="bg-red-600 p-4 rounded-xl">
                  <TbLockPassword className="text-4xl text-white" />
                </div>
              </div>
              <h1 className="font-bold text-3xl text-gray-900 tracking-tight">
                Generate a secure password
              </h1>
              <p className="text-gray-500 text-sm">
                Strong passwords. Zero effort. Maximum security.
              </p>
            </div>

            <fieldset className="flex flex-col gap-8">

              {/* Length */}
              <div className="flex flex-col gap-2">
                <label htmlFor="passwordLength" className="text-gray-700 font-medium">
                  Password length
                </label>

                <input
                  type="number"
                  min={6}
                  max={64}
                  id="passwordLength"
                  name="passwordLength"
                  value={formValues.passwordLength}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none 
              focus:ring-2 focus:ring-red-500 focus:border-red-400 transition shadow-sm"
                />
              </div>

              {/* Options */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: "uppercaseLetters", label: "A-Z" },
                  { id: "lowercaseLetters", label: "a-z" },
                  { id: "numbers", label: "0-9" },
                  { id: "specialSymbols", label: "!@#$%&*" },
                ].map(({ id, label }) => (
                  <label
                    key={id}
                    htmlFor={id}
                    className="flex items-center gap-3 text-gray-700 font-medium cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      id={id}
                      name={id}
                      checked={formValues[id as keyof typeof formValues] as boolean}
                      onChange={handleChange}
                      className="w-5 h-5 accent-red-600"
                    />
                    <span className="text-sm">{label}</span>
                  </label>
                ))}
              </div>

              {/* Button */}
              <button
                type="button"
                onClick={proncessarSenha}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 
            text-white font-semibold shadow-lg transition active:scale-[0.98]"
              >
                Generate password
              </button>

            </fieldset>
          </form>
        </section>
      )}

      <AnimatePresence>
        {generatedPassword && (
          <>
            {/* overlay */}
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >

              {/* modal */}
              <motion.div
                className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 flex flex-col gap-6"
                initial={{ scale: 0.8, opacity: 0, y: 40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 40 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >

                <h1 className="text-2xl font-bold text-gray-800 text-center">
                  Password generated successfully
                </h1>

                {/* senha */}
                <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                  <input
                    type="password"
                    readOnly
                    className="w-full outline-none text-gray-700"
                    value={generatedPassword.slice(0, 30)}
                  />

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      pasteText();
                    }}
                    className="hover:scale-110 transition"
                  >
                    <FaRegCopy className="text-gray-600" />
                  </button>
                </div>

                {/* actions */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    redirectUser('/');
                    setGeneratedPassword('');
                    setOpenModal(false);
                  }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-medium shadow-md"
                >
                  <TfiReload />
                  Generate another password
                </button>

              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {modal && <ModalNotificacao conteudo="Texto copiado!" />}

    </main>
  );
}
