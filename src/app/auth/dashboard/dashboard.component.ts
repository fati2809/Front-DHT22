import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';

declare var DavidAI: any;

interface User {
  id: number;
  username: string;
  hashed_password: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, AfterViewInit {

  users: User[] = [];
  showForm = false;

  newUser = {
    username: '',
    password: ''
  };

  private apiUrl = 'http://10.249.82.101:8000';


  constructor(private http: HttpClient, private router: Router) {}

  // ⭐ Inicializa popovers de Creative Tim (DavidUI)
  ngAfterViewInit() {
    setTimeout(() => {
      try {
        DavidAI.initPopovers();
      } catch (e) {
        console.warn("DavidUI popover no pudo inicializarse");
      }
    }, 300);
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get<User[]>(`${this.apiUrl}/users`).subscribe({
      next: (data) => this.users = data,
      error: (err) => {
        console.error('Error cargando usuarios:', err);
        alert('No se pudieron cargar los usuarios. ¿El backend está encendido?');
      }
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.newUser = { username: '', password: '' };
    }
  }

  addUser() {
    if (!this.newUser.username.trim() || !this.newUser.password.trim()) {
      alert('Completa usuario y contraseña');
      return;
    }

    this.http.post<User>(`${this.apiUrl}/add_user`, this.newUser).subscribe({
      next: () => {
        alert('Usuario creado con éxito');
        this.newUser = { username: '', password: '' };
        this.showForm = false;
        this.loadUsers();
      },
      error: (err) => {
        console.error(err);
        alert('Error: ¿El usuario ya existe?');
      }
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
