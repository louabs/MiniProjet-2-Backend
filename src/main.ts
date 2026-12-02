import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

// Fonction principale elli tebda menha l'application
async function bootstrap() {

  // Nasn3ou l'application NestJS en utilisant AppModule
  const app = await NestFactory.create(AppModule);

  // N7otou validation globale 3la les données eli yeb3athhom l'utilisateur
  app.useGlobalPipes(
    new ValidationPipe({

      // N5aliw ken les propriétés eli mawjouda fel DTO
      whitelist: true,

      // Nraj3ou erreur ken fama propriété mahech ma3roufa fel DTO
      forbidNonWhitelisted: true,

      // N7awlou automatiquement les types des données
      transform: true,
    }),
  );

  // N5admou l'application 3la port mta3 environment, sinon nesta3mlou 3000
  await app.listen(process.env.PORT ?? 3000);
}

// N3aytou l fonction bootstrap bech tebda l'application
void bootstrap();
