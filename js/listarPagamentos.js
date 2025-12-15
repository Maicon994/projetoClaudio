import { db } from "./firebaseConfig.js"
import {
    collection,
    getDocs,
    deleteDoc,
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const listaDiv = document.getElementById("listar-pagamentos")
const modal = document.getElementById("modal-pagamento")

let pagamentoSelecionado = null

async function buscarPagamentos() {
    const snap = await getDocs(collection(db, "pagamentos"))
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

async function carregarLista() {
    const pagamentos = await buscarPagamentos()
    renderizar(pagamentos)
}

function renderizar(pagamentos) {
    listaDiv.innerHTML = ""

    if (pagamentos.length === 0) {
        listaDiv.innerHTML = "<p>Nenhum pagamento cadastrado.</p>"
        return
    }

    for (const p of pagamentos) {
        const div = document.createElement("div")
        div.classList.add("pagamento-item")

        div.innerHTML = `
            <strong>Fornecedor:</strong> ${p.nomeFornecedor}<br>
            <strong>Item:</strong> ${p.item}<br>
            <strong>Valor:</strong> R$ ${Number(p.valor).toFixed(2)}<br>
            <strong>Vencimento:</strong> ${p.dataVencimento}<br>
            <strong>Status:</strong> ${p.status}<br>
            <strong>Pago:</strong> R$ ${(p.pagamento?.valorPago ?? 0).toFixed(2)}<br>
            <strong>Restante:</strong> R$ ${(p.pagamento?.valorRestante ?? p.valor).toFixed(2)}<br><br>

            <button class="btn-pagar" data-id="${p.id}"> Pagar</button>
            <button class="btn-Excluir" data-id="${p.id}"> Excluir</button>
        `
        listaDiv.appendChild(div)
    }
}

function abrirModal(pagamento) {
    pagamentoSelecionado = pagamento

    document.getElementById("valorOriginal").textContent = pagamento.valor.toFixed(2)
    document.getElementById("valorJuros").textContent = "0.00"
    document.getElementById("valorPago").textContent = "0.00"
    document.getElementById("valorRestante").textContent = pagamento.valor.toFixed(2)

    document.getElementById("totalParcelas").value = 1
    document.getElementById("parcelasPagas").value = 1
    document.getElementById("formaPagamento").value = "dinheiro"
    document.getElementById("dataPagamento").value = ""

    modal.classList.remove("hidden")
}

function fecharModal() {
    modal.classList.add("hidden")
    pagamentoSelecionado = null
}

function calcularJuros(p, dataPagamento) {
    const venc = new Date(p.dataVencimento)
    const pag = new Date(dataPagamento)

    if (pag <= venc) return 0

    const dias = Math.ceil((pag - venc) / 86400000)
    return p.valor * (p.juros / 100) * dias
}

function calcularValores() {
    if (!pagamentoSelecionado) return

    const totalParcelas = Number(totalParcelasInput.value)
    let parcelasPagas = Number(parcelasPagasInput.value)

    if (parcelasPagas > totalParcelas)
        parcelasPagas = totalParcelas

    parcelasPagasInput.max = totalParcelas

    const dataPag = dataPagamento.value
    if (!dataPag) return

    const juros = calcularJuros(pagamentoSelecionado, dataPag)
    const total = pagamentoSelecionado.valor + juros

    const valorParcela = total / totalParcelas
    const pago = valorParcela * parcelasPagas
    const restante = total - pago

    valorJuros.textContent = juros.toFixed(2)
    valorPago.textContent = pago.toFixed(2)
    valorRestante.textContent = restante.toFixed(2)
}

async function confirmarPagamento() {
    const forma = formaPagamento.value
    const totalParcelas = Number(totalParcelasInput.value)
    const parcelasPagas = Number(parcelasPagasInput.value)
    const dataPag = dataPagamento.value

    const juros = calcularJuros(pagamentoSelecionado, dataPag)
    const total = pagamentoSelecionado.valor + juros
    const valorParcela = total / totalParcelas
    const valorPago = valorParcela * parcelasPagas
    const valorRestante = total - valorPago

    const status = valorRestante <= 0 ? "pago" : "parcial"

    await updateDoc(doc(db, "pagamentos", pagamentoSelecionado.id), {
        status,
        pagamento: {
            forma,
            parcelasTotais: totalParcelas,
            parcelasPagas,
            valorPago,
            valorRestante,
            dataPagamento: dataPag
        }
    })

    alert("Pagamento registrado com sucesso!")
    fecharModal()
    carregarLista()
}

/* EVENTOS */
listaDiv.addEventListener("click", async (e) => {
    const btnExcluir = e.target.closest(".btn-Excluir")
    const btnPagar = e.target.closest(".btn-pagar")

    if (btnExcluir) {
        await deleteDoc(doc(db, "pagamentos", btnExcluir.dataset.id))
        carregarLista()
    }

    if (btnPagar) {
        const lista = await buscarPagamentos()
        abrirModal(lista.find(p => p.id === btnPagar.dataset.id))
    }
})

/* Inputs */
const totalParcelasInput = document.getElementById("totalParcelas")
const parcelasPagasInput = document.getElementById("parcelasPagas")
const dataPagamento = document.getElementById("dataPagamento")
const formaPagamento = document.getElementById("formaPagamento")

const valorJuros = document.getElementById("valorJuros")
const valorPago = document.getElementById("valorPago")
const valorRestante = document.getElementById("valorRestante")

totalParcelasInput.addEventListener("input", calcularValores)
parcelasPagasInput.addEventListener("input", calcularValores)
dataPagamento.addEventListener("change", calcularValores)

document.getElementById("fecharModal").addEventListener("click", fecharModal)
document.getElementById("confirmarPagamento").addEventListener("click", confirmarPagamento)

document.addEventListener("DOMContentLoaded", carregarLista)
