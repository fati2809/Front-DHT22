import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

// ⬅️ IMPORTANTE: importar el navbar
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-sensor',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    NavbarComponent     // ⬅️ AÑADIDO AQUÍ
  ],
  templateUrl: './sensor.component.html',
})
export class SensorComponent implements OnInit {

  backendURL = "http://10.249.82.101:8000";

  datos: any[] = [];
  ultimoTemp: number | null = null;
  ultimoHum: number | null = null;
  intervalo: number | null = null;

  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarDatos();
    this.conectarWS();
  }

  cargarDatos() {
    this.http.get<any[]>(`${this.backendURL}/api/datos`).subscribe({
      next: res => {
        console.log("📌 Datos recibidos:", res);

        this.datos = res;

        const ultimo = res[res.length - 1];
        if (ultimo) {
          this.ultimoTemp = ultimo.temp;
          this.ultimoHum = ultimo.hum;
          this.intervalo = ultimo.intervalo;
        }

        this.cd.detectChanges();
      },
      error: err => console.error("❌ Error:", err)
    });
  }

  conectarWS() {
    const ws = new WebSocket(`ws://10.249.82.101:8000/ws/sensor`);

    ws.onmessage = (event) => {
      const nuevo = JSON.parse(event.data);

      this.datos.push(nuevo);

      this.ultimoTemp = nuevo.temp;
      this.ultimoHum = nuevo.hum;
      this.intervalo = nuevo.intervalo;

      this.cd.detectChanges();
    };
  }
}
