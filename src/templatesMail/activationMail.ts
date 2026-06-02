export const activationMailTemplate = (url: string) => {
  return `
    <div class="bg-gray-100 min-h-screen flex items-center justify-center py-12">
      <div class="bg-white shadow-xl rounded-lg p-8 max-w-lg w-full border border-gray-200">
        <h1 class="text-3xl font-extrabold text-blue-700 mb-4 text-center">
          Activation du compte
        </h1>
        <p class="text-gray-700 mb-6 text-center">
          Bienvenue ! Pour finaliser votre inscription, cliquez sur le bouton ci-dessous :
        </p>
        <div class="text-center">
          <a 
            href="${url}" 
            class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-md shadow-md transition duration-300 ease-in-out"
          >
            Activer mon compte
          </a>
        </div>
        <p class="text-sm text-gray-500 mt-6 text-center">
          Si vous n’avez pas créé de compte, ignorez simplement cet email.
        </p>
      </div>
    </div>
  `;
};
