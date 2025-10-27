import React, { useState } from "react";
import { useForm } from "react-hook-form";

function FormularioCep() {
  const { register, handleSubmit } = useForm();
  const [dadosCep, setDadosCep] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  async function onSubmit(data) {
    const cep = data.cep.replace(/\D/g, "");
    if (cep.length !== 8) {
      setErro("CEP inválido. Digite 8 números.");
      return;
    }

    setCarregando(true);
    setErro(null);

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const dados = await resposta.json();

      if (dados.erro) {
        setErro("CEP não encontrado.");
        setDadosCep(null);
      } else {
        setDadosCep(dados);
      }
    } catch (e) {
      setErro("Erro ao buscar o CEP.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-4">
          Pesquise o seu CEP
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <label className="flex flex-col text-gray-700">
            CEP:
            <input
              type="text"
              {...register("cep")}
              placeholder="Ex: 01001000"
              className="mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Buscar
          </button>
        </form>

        {carregando && (
          <p className="text-center text-gray-600 mt-4">Carregando...</p>
        )}
        {erro && (
          <p className="text-center text-red-500 font-medium mt-4">{erro}</p>
        )}

        {dadosCep && (
          <ul className="mt-6 border-t pt-4 text-gray-700">
            <li className="mb-2">
              <strong>Localidade:</strong> {dadosCep.localidade}
            </li>
            <li>
              <strong>Estado:</strong> {dadosCep.uf}
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}

export default FormularioCep;
