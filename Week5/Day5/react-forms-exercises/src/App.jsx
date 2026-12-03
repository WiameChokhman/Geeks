import BookForm from './components/BookForm';
import UserForm from './components/UserForm';

export default function App() {
  return (
    <div>
      <section>
        <BookForm />
      </section>

      <hr style={{ margin: '40px 0' }} />

      <section>
        <UserForm />
      </section>
    </div>
  );
}