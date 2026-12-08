import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'appFilter',
})

 export class AppFilterPipe implements PipeTransform {
  // transform(value: unknown, ...args: unknown[]): unknown {
  transform(items: any[], searchTerm: string): any[] {
    console.log("hakusana: " + searchTerm);
    if(!items){
      return [];
    };
    if(!searchTerm){
      return items;
    };
    searchTerm = searchTerm.toLocaleLowerCase();
    return items.filter(item => {
      return item.name.toLocaleLowerCase().includes(searchTerm);
    });
  }
}
