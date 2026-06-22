import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  deleteDoc,
  updateDoc,
  doc
} from '@angular/fire/firestore';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
})
export class HomePage implements OnInit {
  nome = '';
  produtos: any[] = [];
  usuarios: any[] = [];

  constructor(private firestore: Firestore) {}

  ngOnInit() {
    this.listarProdutos();
    this.carregarApi();
  }

  listarProdutos() {
    const produtosRef = collection(this.firestore, 'produtos');
    collectionData(produtosRef, { idField: 'id' }).subscribe((dados: any) => {
      this.produtos = dados;
    });
  }

  async salvarProduto() {
    if (!this.nome.trim()) {
      alert('Digite um nome');
      return;
    }

    const produtosRef = collection(this.firestore, 'produtos');
    await addDoc(produtosRef, {
      nome: this.nome
    });

    this.nome = '';
  }

  async editarProduto(produto: any) {
    const novoNome = prompt('Digite o novo nome:', produto.nome);

    if (novoNome && novoNome.trim()) {
      const produtoDoc = doc(this.firestore, `produtos/${produto.id}`);
      await updateDoc(produtoDoc, {
        nome: novoNome
      });
    }
  }

  async excluirProduto(produto: any) {
    const confirmar = confirm('Deseja excluir este produto?');

    if (confirmar) {
      const produtoDoc = doc(this.firestore, `produtos/${produto.id}`);
      await deleteDoc(produtoDoc);
    }
  }

  async carregarApi() {
    const resposta = await fetch('https://jsonplaceholder.typicode.com/users');
    this.usuarios = await resposta.json();
  }
}