import { inject, Service } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Service()
export class Frontendtettiservice {
      private frontendinfo: Array<any> = [
    {
      id: 1,
      title: 'Disa',
      author: 'Satu Rämö',
      type: 'Kovakantinen, suomi',
      price: 29.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789510508565_1-disa.jpg'
    },
    {
      id: 2,
      title: 'Pitkä aukea',
      author: 'Tommi Kinnunen',
      type: 'Kovakantinen, suomi',
      price: 31.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789510516805_1-pitkaaukea.jpg'
    },
    {
      id: 3,
      title: 'Tatu ja Patu, syömään!',
      author: 'Aino Havukainen / Sami Toivonen',
      type: 'Kovakantinen, suomi',
      price: 14.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789511518624_1-tatu-japatu-syomaan.jpg'
    }
  ];
}