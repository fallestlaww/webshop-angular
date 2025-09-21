import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map } from 'rxjs/operators';
import * as CartActions from '../actions/cart.actions';
import * as ProductActions from '../actions/product.actions';

@Injectable()
export class CartEffects {
    private actions$ = inject(Actions);

    returnToStockOnRemove$ = createEffect(() =>
        this.actions$.pipe(
            ofType(CartActions.removeFromCartAndReturnStock),
            map(({ productId }) => {
                return ProductActions.updateProduct({
                    id: productId,
                    product: { stock: 0 }
                });
            })
        )
    );
}
