import { SystemUserProxy } from "./classes/SystemUserProxy";

async function clientCode(): Promise<void> {
  const user = new SystemUserProxy('Luiz', 'luizoassilva');
  console.log('Isso vai levar 2 segundos');
  console.log(await user.getLazyLoadAddresses());
  console.log('Isso vai se repetir!(cache)');

  for(let i = 0; i < 5; i++) {
    console.log(await user.getLazyLoadAddresses());
  }
}

clientCode();
