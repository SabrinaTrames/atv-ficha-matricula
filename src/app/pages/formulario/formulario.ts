import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormArray, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrls: ['./formulario.css']
})
export class Formulario implements OnInit {

  form!: FormGroup; // 👈 importante

  dados: any;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3), Validators.pattern('^[A-Za-zÀ-ÿ\\s]+$')]],
      email: ['', [Validators.required, Validators.email]],
      telefones: this.fb.array([
        this.fb.control('', Validators.required)
      ]),
      idade: ['', [Validators.required, Validators.min(18), Validators.max(130)]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarSenha: ['', Validators.required],
      genero: ['', Validators.required],
      cidade: ['', Validators.required],
      termos: [false, Validators.requiredTrue]
    });
  }

  get telefones() {
    return this.form.get('telefones') as FormArray;
  }

  adicionarTelefone() {
    this.telefones.push(this.fb.control('', Validators.required));
  }

  removerTelefone(index: number) {
    this.telefones.removeAt(index);
  }

  senhasIguais() {
    return this.form.value.senha === this.form.value.confirmarSenha;
  }

  onSubmit() {
    if (this.form.valid && this.senhasIguais()) {
      this.dados = this.form.value;
    }
  }
}