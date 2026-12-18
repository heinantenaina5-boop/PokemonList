import Form from "next/form";

type SearchProps = {
  placeholder: string;
  defaultValue: string;
};

export default function Search({ placeholder, defaultValue }: SearchProps) {
  return (
    <Form action="/" className="search">
      <label htmlFor="search" className="sr-only">Rechercher un Pokémon</label>
      <input
        id="search"
        name="query"
        type="search"
        placeholder={placeholder}
        defaultValue={defaultValue}
        autoComplete="off"
      />
      <button type="submit" className="retry">Rechercher</button>
    </Form>
  );
}
