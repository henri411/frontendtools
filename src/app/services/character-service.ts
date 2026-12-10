import { inject, Service } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Service()
export class CharacterService {
   private httpClient = inject(HttpClient);
   private url = 'https://api.disneyapi.dev/character';
   //characterData$ = CharacterService.getData();
   getData(): Observable<any> {
      return this.httpClient.get<any>(this.url).pipe(
         map(response => response.data)
      );
   }
   setCategory(selectedCategory: string) {
      this.url = 'https://api.disneyapi.dev/character' + selectedCategory;
      console.log("tämän hetkinen urli on  " + this.url);
   }
}
