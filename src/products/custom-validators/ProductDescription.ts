import {ValidatorConstraint,ValidatorConstraintInterface,} from 'class-validator';
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';

@ValidatorConstraint({
  name: 'ProductDescription',
  async: true
})
export class ProductDescription
  implements ValidatorConstraintInterface
{
  message: string = '';

  async validate(description: string) {
    dotenv.config();
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ?? "");
    const model = genAI.getGenerativeModel({
      model: 'models/gemini-flash-latest',
    });

    const prompt = `Étant donnée la description fournie ci-dessous,
vérifie si elle signifie quelque chose du point de vue d’un utilisateur et
qu’elle ne contient aucun contenu offensant ni informations vagues

la description: "${description}"
si tu penses que la description est valide, renvoie "valid" sinon tape "invalid"
+ la raison pour laquelle tu penses que c'est invalide
la réponse doit être envoyée dans un format lisible par un humain,
puisqu’elle sera utilisée pour envoyer un retour au client`;

    const result = await model.generateContent(prompt);
    const response = result.response;

    const isValid =
      !response.text().toLowerCase().includes('invalid');

    if (!isValid) this.message = response.text();
    return isValid;
  }

  defaultMessage() {
    return this.message;
  }
}
