import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ExcludePasswordInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(map((data) => this.excludePassword(data)));
  }

  private excludePassword(data: any): unknown {
    if (!data) {
      return data;
    }

    if (Array.isArray(data)) {
      return data.map((item) => this.excludePassword(item));
    }

    const { password, ...rest } = data;

    return rest;
  }
}
