export default function ContactForm() {
  return (
    <div className="bg-white shadow-lg rounded-lg p-8">
      <h2 className="text-2xl font-bold">
        Just Say Hello!
      </h2>

      <p className="text-gray-500 mt-2 mb-8">
        Do you fancy saying hi to me or want to
        get started with your project? Feel free
        to contact me.
      </p>

      <form className="space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            placeholder="Template Cookie"
            className="border rounded px-4 py-3 outline-none focus:border-green-500 border-gray-300"
          />

          <input
            type="email"
            placeholder="zakirsoft@gmail.com"
            className="border rounded px-4 py-3 outline-none focus:border-green-500 border-gray-300"
          />
        </div>

        <input
          placeholder="Hello!"
          className="w-full border rounded px-4 py-3 outline-none focus:border-green-500 border-gray-300"
        />

        <textarea
          rows={5}
          placeholder="Subjects"
          className="w-full border rounded px-4 py-3 outline-none focus:border-green-500 resize-none border-gray-300"
        />

        <button
          className="bg-green-600 hover:bg-green-700 transition px-8 py-3 rounded-full text-white font-semibold"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}