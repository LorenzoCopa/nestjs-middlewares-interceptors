import { Injectable } from '@nestjs/common';
import { map, of, tap } from 'rxjs';

@Injectable()
export class AppService {
  getHello(): string {
    // const myObservable = new Observable<number>((observer) => {
    //   observer.next(1);
    //   observer.next(2);
    //   observer.next(3);
    //   observer.complete(); // Finaliza el observable
    // });
    //
    // myObservable.subscribe((value) => console.log(value));
    //

    // of, crea un observable con un conjunto definido de valores
    // pipe, utilizar los operadores del observable
    // tap, podemos utilizar efectos sin alterar los valores
    // subscribe, ejecutamos "tap"
    // map, transforma los valores emitidos
    of(1, 2, 3)
      .pipe(
        tap((value) => console.log(`Before ${value}`)),
        map((value) => value * 10),
        tap((value) => console.log(`After : ${value}`)),
      )
      .subscribe();
    return 'Hello World!';
  }
}
