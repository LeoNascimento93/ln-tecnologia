import axios from "axios";

interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
}

export const buscarEnderecoPorCEP = async (
  cep: string
): Promise<ViaCepResponse> => {
  try {
    const response = await axios.get<ViaCepResponse>(
      `https://viacep.com.br/ws/${cep}/json/`
    );

    if (response.data.logradouro === undefined) {
      throw new Error("CEP não encontrado");
    }

    return response.data;
  } catch (error) {
    throw new Error(
      "Erro ao buscar CEP. Verifique o número e tente novamente."
    );
  }
};
