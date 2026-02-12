"use client"

import { useState } from "react"


export default function Admin(){
    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [preco, setPreco] = useState('')
    const [imagem, setImagem] = useState('')


   async function salvar(e:any) {
    e.preventDefault()

    await fetch("http://localhost:3000/produtos",{
        method:'POST',
        headers: {'Content-Type':'application/json'},
        body:JSON.stringify({
            nome,
            descricao,
            preco: Number(preco),
            imagem
        })
    })
    alert('Produto cadastrado!')
    setNome('')
    setDescricao('')
    setPreco('')
    setImagem('')
   }

    return(
        <div>
            <h1>Admin - Cadastrar Produtos</h1>

            <form onSubmit={}>
                <input
                placeholder="Digite o Nome do Produto"
                value={nome}
                onChange={e => setNome(e.target.value)}
                />
                <textarea 
                placeholder="Digite a descrição do produto"
                value={descricao}
                onChange={e => setDescricao(e.target.value)}
                />
                <input
                placeholder="Preço"
                value={preco}
                onChange={e => setPreco(e.target.value)}
                />
                <input
                placeholder="Digite a URL da imagem"
                value={imagem}
                onChange={e => setImagem(e.target.value)}
                />

                <button type="submit">Salvar Produto</button>
            </form>
        </div>
    )
}