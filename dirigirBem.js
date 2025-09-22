const prompt = require('prompt-sync')();

// Classe que representa um aluno
class Aluno {
    constructor(nome) {
        this.nome = nome;
        this.nivel = 'iniciante';
        this.aulasRealizadas = 0;
    }

    concluirAula() {
        this.aulasRealizadas++;
        if (this.aulasRealizadas >= 10 && this.aulasRealizadas < 20) {
            this.nivel = 'intermediário';
        } else if (this.aulasRealizadas >= 20) {
            this.nivel = 'avançado';
        }
    }

    mostrarProgresso() {
        console.log(`Aluno: ${this.nome}`);
        console.log(`Nível: ${this.nivel}`);
        console.log(`Aulas realizadas: ${this.aulasRealizadas}`);
        if (this.nivel === 'avançado') {
            console.log('Apto para o exame prático!');
        } else {
            console.log('Ainda não está apto para o exame prático.');
        }
        console.log('-----------------------------');
    }
}

class Instrutor {
    registrarAula(aluno) {
        const nivelAnterior = aluno.nivel;
        aluno.concluirAula();
        // Só mostra progresso se o nível mudou
        if (aluno.nivel !== nivelAnterior) {
            aluno.mostrarProgresso();
        }
    }
}

// Solicita a quantidade de alunos
const quantidadeAlunos = parseInt(prompt('Quantos alunos deseja cadastrar? '));
const alunos = [];

for (let i = 0; i < quantidadeAlunos; i++) {
    const nome = prompt(`Digite o nome do aluno ${i + 1}: `);
    alunos.push(new Aluno(nome));
}

const instrutor = new Instrutor();

for (const aluno of alunos) {
    const aulas = parseInt(prompt(`Quantas aulas ${aluno.nome} realizou? `));
    let nivelMostrado = false;
    for (let i = 0; i < aulas; i++) {
        // Mostra o progresso do nível iniciante apenas uma vez
        if (!nivelMostrado && aluno.nivel === 'iniciante') {
            aluno.mostrarProgresso();
            nivelMostrado = true;
        }
        instrutor.registrarAula(aluno);
    }
    // Se o aluno não mudou de nível, garante que o progresso seja mostrado uma vez
    if (!nivelMostrado) {
        aluno.mostrarProgresso();
    }
}