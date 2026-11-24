import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'cast'
})
export class CastPipe implements PipeTransform {
    transform<T>(value: unknown, typeToken?: T): T {
        return value as T;
    }
}