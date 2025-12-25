package com.Bookstore.Ecomerce.project.Sevice;

import com.Bookstore.Ecomerce.project.Repository.BookRepository;
import com.Bookstore.Ecomerce.project.Entity.Book;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@RequiredArgsConstructor
@Service
public class BookService {
    private final BookRepository bookRepository;

    public List<Book> getAllBooks(){
        return bookRepository.findAll();
    }

    public Book getBookById(Long id){
        return bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found with id: " + id));
    }

    public Book saveBook(Book book){
        return bookRepository.save(book);
    }

    public Book updateBook(Long id, Book updated){
        Book b = getBookById(id);
        b.setTitle(updated.getTitle());
        b.setPrice(updated.getPrice());
        b.setCategory(updated.getCategory());
        return bookRepository.save(b);
    }

    public void deleteBook(Long id){
        bookRepository.deleteById(id);
    }
}
