import { db } from "./firebaseConfig.js"
import { collection, addDoc }
from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

document.getElementById("btnEnviar").addEventListener("click", async () => {

    const dados = {
        nomeFornecedor: nomeFornecedor.value.trim(),
        item: item.value.trim(),
        valor: Number(valor.value),
        dataCompra: dataCompra.value,
        dataVencimento: dataVencimento.value,
        juros: juros.value === "" ? 0.5 : Number(juros.value),

        status: "pendente",

        pagamento: {
            forma: null,
            parcelasTotais: 1,
            parcelasPagas: 0,
            valorPago: 0,
            dataPagamento: null
        }
    }

    try {
        await addDoc(collection(db, "pagamentos"), dados)
        alert("Pagamento cadastrado com sucesso!")
    } catch (e) {
        console.error(e)
        alert("Erro ao cadastrar pagamento")
    }
})
