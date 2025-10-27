import { useState } from "react";

function FormularioEntrevero() {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    egresso: "",
    pago: "",
    foto: "",
  });

  const [lista, setLista] = useState([]); // lista de cadastros enviados

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Dados enviados:", formData);
    alert(`Mensagem enviada por ${formData.nome}!`);

    // adiciona o participante à lista
    setLista((prev) => [...prev, formData]);

    // limpa o formulário
    setFormData({
      nome: "",
      telefone: "",
      egresso: "",
      pago: "",
      foto: "",
    });
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-blue-100 to-blue-300 text-gray-800 py-10">
      {/* FORMULÁRIO */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-96 text-center flex flex-col gap-5 mb-10"
      >
        <h1 className="text-2xl font-bold mb-4 text-blue-600">
          Cadastro de Participante
        </h1>

        {/* Nome */}
        <div className="flex flex-col text-left">
          <label className="font-semibold mb-1">Nome:</label>
          <input
            type="text"
            name="nome"
            placeholder="Digite o seu nome"
            value={formData.nome}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Telefone */}
        <div className="flex flex-col text-left">
          <label className="font-semibold mb-1">Telefone:</label>
          <input
            type="text"
            name="telefone"
            placeholder="Digite o seu telefone"
            value={formData.telefone}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Egresso */}
        <div className="flex flex-col text-left">
          <label className="font-semibold mb-1">Egresso/Convidado:</label>
          <div className="flex justify-around mt-1">
            <label>
              <input
                type="radio"
                name="egresso"
                value="Sim"
                checked={formData.egresso === "Sim"}
                onChange={handleChange}
                className="mr-2"
              />
              Sim
            </label>
            <label>
              <input
                type="radio"
                name="egresso"
                value="Não"
                checked={formData.egresso === "Não"}
                onChange={handleChange}
                className="mr-2"
              />
              Não
            </label>
          </div>
        </div>

        {/* Pago */}
        <div className="flex flex-col text-left">
          <label className="font-semibold mb-1">Pago:</label>
          <div className="flex justify-around mt-1">
            <label>
              <input
                type="radio"
                name="pago"
                value="Sim"
                checked={formData.pago === "Sim"}
                onChange={handleChange}
                className="mr-2"
              />
              Sim
            </label>
            <label>
              <input
                type="radio"
                name="pago"
                value="Não"
                checked={formData.pago === "Não"}
                onChange={handleChange}
                className="mr-2"
              />
              Não
            </label>
          </div>
        </div>

        {/* Foto */}
        <div className="flex flex-col text-left">
          <label className="font-semibold mb-1">Foto (URL):</label>
          <input
            type="text"
            name="foto"
            placeholder="URL da foto"
            value={formData.foto}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          type="submit"
          className="mt-4 bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition-all duration-300"
        >
          Cadastrar
        </button>
      </form>

      {/* TABELA / LISTA DE PARTICIPANTES */}
      {lista.length > 0 && (
        <div className="bg-white shadow-xl rounded-2xl p-6 w-11/12 md:w-2/3">
          <h2 className="text-xl font-bold text-blue-600 mb-4 text-center">
            Participantes Cadastrados
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lista.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl p-4 flex flex-col items-center text-center shadow-sm hover:shadow-md transition"
              >
                {item.foto ? (
                  <img
                    src={item.foto}
                    alt={item.nome}
                    className="w-24 h-24 rounded-full object-cover mb-3"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gray-200 rounded-full mb-3 flex items-center justify-center text-gray-500">
                    Sem Foto
                  </div>
                )}
                <h3 className="font-semibold text-lg">{item.nome}</h3>
                <p className="text-sm text-gray-600">{item.telefone}</p>
                <p className="text-sm mt-1">
                  Egresso: <strong>{item.egresso}</strong>
                </p>
                <p className="text-sm">
                  Pago: <strong>{item.pago}</strong>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default FormularioEntrevero;
