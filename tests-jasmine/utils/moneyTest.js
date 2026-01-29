import { formatCurrency } from '../../scripts/utils/money.js';

describe(' test suite :formatCurrency' , () =>{
  it('covert the cents to dollar' , () => {
    expect(formatCurrency(2095)).toEqual('20.95');
  });
  it('work with zero' ,() =>{
    expect(formatCurrency(0)).toEqual('0.00');
  });
  it('round up to the nearest cent', () => {
    expect(formatCurrency(2009.5)).toEqual('20.10');
  });
});
