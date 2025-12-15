import { db } from "./firebaseConfig.js"
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

function getInput() {
    return {
        nomeCliente: document.getElementById("nomeCliente"),
        item: document.getElementById("item"),
        valor: document.getElementById("valor"),
        dataCompra: document.getElementById("dataCompra"),
        dataVencimento: document.getElementById("dataVencimento"),
        juros: document.getElementById("juros")
    }
}

function getValores({ nomeCliente, item, valor, dataCompra, dataVencimento, juros }) {
    return {
        nomeCliente: nomeCliente.value.trim(),
        item: item.value.trim(),
        valor: parseFloat(valor.value),
        dataCompra: dataCompra.value,
        dataVencimento: dataVencimento.value,
        juros: juros.value === "" ? 0.5 : parseFloat(juros.value),

        status: "pendente",

        pagamento: {
            forma: null,            // dinheiro | cartao | parcelado
            parcelasTotais: 1,      // máximo 6 depois
            parcelasPagas: 0,
            valorPago: 0,
            dataPagamento: null
        }

    }
}

document.getElementById("btnEnviar").addEventListener("click", async function () {
    const input = getInput()
    const dados = getValores(input)

    console.log("Dados enviados:", dados)

    try {
        const ref = await addDoc(collection(db, "recebimentos"), dados)
        console.log("ID do documento:", ref.id)
        alert("Conta cadastrada com sucesso!")
    } catch (e) {
        console.log("Erro:", e)
        alert("Erro ao cadastrar")
    }
})
