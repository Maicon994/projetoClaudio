import { db } from "./firebaseConfig.js"
import {
    collection,
    getDocs,
    deleteDoc,
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js"

const listaDiv = document.getElementById("listar-recebimentos")
const modal = document.getElementById("modal-pagamento")
const overlay = document.getElementById("overlay")

let recebimentoAtual = null

async function buscarRecebimentos() {
    const snap = await getDocs(collection(db, "recebimentos"))
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

async function carregarLista() {
    const dados = await buscarRecebimentos()
    listaDiv.innerHTML = ""

    dados.forEach(r => {
        const pago = r.valorPago ?? 0
        const restante = r.valorRestante ?? r.valor

        const div = document.createElement("div")
        div.className = "recebimento-item"
        div.innerHTML = `
            <strong>${r.nomeCliente}</strong><br>
            ${r.item}<br>
            Valor: R$ ${r.valor.toFixed(2)}<br>
            Status: ${r.status ?? "pendente"}<br>
            ${r.status === "pago"
                ? "<strong>QUITADO</strong>"
                : `Pago: R$ ${pago.toFixed(2)} | Falta: R$ ${restante.toFixed(2)}`}

            <br><br>
            <button class="pagar" data-id="${r.id}">Pagar</button>
            <button class="excluir" data-id="${r.id}">Excluir</button>
        `
        listaDiv.appendChild(div)
    })
}

function abrirModal(recebimento) {
    recebimentoAtual = recebimento

    document.getElementById("valorOriginal").textContent =
        recebimento.valor.toFixed(2)

    document.getElementById("valorJuros").textContent = "0.00"
    document.getElementById("valorPago").textContent = "0.00"
    document.getElementById("valorRestante").textContent =
        recebimento.valor.toFixed(2)

    document.getElementById("totalParcelas").value = 1
    document.getElementById("parcelasPagas").value = 1

    overlay.classList.remove("hidden")
    modal.classList.remove("hidden")
}

function fecharModal() {
    modal.classList.add("hidden")
    overlay.classList.add("hidden")
    recebimentoAtual = null
}

function calcularJuros(dataPagamento) {
    const venc = new Date(recebimentoAtual.dataVencimento)
    const pag = new Date(dataPagamento)
    if (pag <= venc) return 0

    const dias = Math.ceil((pag - venc) / 86400000)
    return recebimentoAtual.valor * (recebimentoAtual.juros / 100) * dias
}

function recalcular() {
    if (!recebimentoAtual) return

    const totalParcelas = Number(totalParcelasInput.value)
    parcelasPagasInput.max = totalParcelas

    const parcelasPagas = Number(parcelasPagasInput.value)
    const data = dataPagamentoInput.value
    if (!data) return

    const juros = calcularJuros(data)
    const total = recebimentoAtual.valor + juros
    const valorParcela = total / totalParcelas
    const pagoAgora = valorParcela * parcelasPagas
    const restante = total - pagoAgora

    valorJuros.textContent = juros.toFixed(2)
    valorPago.textContent = pagoAgora.toFixed(2)
    valorRestante.textContent = Math.max(restante, 0).toFixed(2)

    linhaRestante.style.display =
        restante <= 0 ? "none" : "block"
}

async function confirmarPagamento() {
    const totalParcelas = Number(totalParcelasInput.value)
    const parcelasPagas = Number(parcelasPagasInput.value)
    const data = dataPagamentoInput.value

    const juros = calcularJuros(data)
    const total = recebimentoAtual.valor + juros
    const pago = (total / totalParcelas) * parcelasPagas
    const restante = total - pago

    await updateDoc(doc(db, "recebimentos", recebimentoAtual.id), {
        status: restante <= 0 ? "pago" : "parcial",
        valorPago: pago,
        valorRestante: Math.max(restante, 0),
        dataPagamento: data,
        parcelasTotais: totalParcelas,
        parcelasPagas
    })

    fecharModal()
    carregarLista()
}

listaDiv.addEventListener("click", async e => {
    if (e.target.classList.contains("excluir")) {
        await deleteDoc(doc(db, "recebimentos", e.target.dataset.id))
        carregarLista()
    }

    if (e.target.classList.contains("pagar")) {
        const lista = await buscarRecebimentos()
        abrirModal(lista.find(r => r.id === e.target.dataset.id))
    }
})

const totalParcelasInput = document.getElementById("totalParcelas")
const parcelasPagasInput = document.getElementById("parcelasPagas")
const dataPagamentoInput = document.getElementById("dataPagamento")

const valorJuros = document.getElementById("valorJuros")
const valorPago = document.getElementById("valorPago")
const valorRestante = document.getElementById("valorRestante")
const linhaRestante = document.getElementById("linhaRestante")

totalParcelasInput.addEventListener("input", recalcular)
parcelasPagasInput.addEventListener("input", recalcular)
dataPagamentoInput.addEventListener("change", recalcular)

document.getElementById("confirmarPagamento").onclick = confirmarPagamento
document.getElementById("fecharModal").onclick = fecharModal
overlay.onclick = fecharModal

document.addEventListener("DOMContentLoaded", carregarLista)
