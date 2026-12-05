import { Discount } from "./Discount";
import { ShoppingCart } from "./ShoppingCart";

describe('ShoppingCart', () => {
    
    describe('ShoppingCart without discount', () => {

        let sut: ShoppingCart;
        class DiscountMock extends Discount {}

        beforeEach(() => {
            sut = new ShoppingCart(new DiscountMock());
        });

        it('should be an empty cart when no product is added', () => {
            expect(sut.isEmpty()).toBe(true);
            expect(sut.items.length).toBe(0);
        });

        it('should add items to the cart', () => {
            sut.addItem({ name: 'Produto 1', price: 10 });

            expect(sut.items.length).toBe(1);
            expect(sut.isEmpty()).toBe(false);
        });

        it('should remove one item from the cart', () => {
            sut.addItem({ name: 'Produto 1', price: 10 });
            sut.addItem({ name: 'Produto 2', price: 20 });
        
            sut.removeItem(0);

            expect(sut.items.length).toBe(1);
            expect(sut.items[0].name).toBe('Produto 2');
        });

        it('should calculate total correctly', ()=> {
            sut.addItem({ name: 'Produto 1', price: 10 });
            sut.addItem({ name: 'Produto 2', price: 20 });

            expect(sut.total()).toBe(30);
        });  

        it('should clear cart', ()=> {
            sut.addItem({ name: 'Produto 1', price: 10 });
            sut.addItem({ name: 'Produto 2', price: 10 });

            sut.clear();

            expect(sut.items.length).toBe(0);
            expect(sut.isEmpty()).toBe(true);
        });
    });

       

    describe('ShoppingCart with discount', () => {

        let sut: ShoppingCart;
        class DiscountMock extends Discount {
            calculate(price: number): number {
                return price - (price * 0.10);
            }
        }

        beforeEach(() => {
            sut = new ShoppingCart(new DiscountMock());
        });

        it('should apply discount correctly', () => {
            sut.addItem({ name: 'calça', price: 200 });

            expect(sut.totalWithDiscount()).toBe(180);
        });
    
        
    });

    // testando a integração do ShoppingCart com Discount

    describe('ShoppingCart and Discount integration', () => {
        let sut: ShoppingCart;
        let discountMock: DiscountMock;

        class DiscountMock extends Discount {
            calculate(price: number): number {
                return price - (price * 0.50);
            }
        }
        
        beforeEach(() => {
            discountMock = new DiscountMock(); 
            sut = new ShoppingCart(discountMock);
        });

        it('should call discount.calculate(price) with total price once when totalWithDiscount is called', () => {
            sut.addItem({ name: 'Caneta', price: 10 });

            // espia quando o método calculate de Discount é chamado
            let discountMockSpy = jest.spyOn(discountMock, 'calculate'); // a instância utilizada tem que ser a mesma na sua criação

            expect(sut.totalWithDiscount()).toBe(5);
            
            expect(discountMockSpy).toHaveBeenCalledTimes(1); // quantas vezes calculate foi chamado
            expect(discountMockSpy).toHaveBeenCalledWith(sut.total()); // calculate temque ser chamado com o valor do total
        });

    });
});