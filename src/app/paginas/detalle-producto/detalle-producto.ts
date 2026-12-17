import { Component,inject,input,computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Tienda } from '../../servicios/tienda';


@Component({
  imports: [RouterLink,CurrencyPipe],
  selector: 'app-detalle-producto',
  styleUrl: './detalle-producto.css',
  templateUrl: './detalle-producto.html',
})
export class DetalleProducto {
  protected tienda = inject(Tienda);
  id = input.required<string>();
  producto = computed(() => this.tienda.buscar(Number(this.id())));
}
