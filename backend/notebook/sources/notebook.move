#[allow(duplicate_alias)]
module 0x0::notebook {
    use std::string;
    use sui::tx_context::{TxContext, sender};

    /// A page in the notebook
    public struct Page has store {
        content: string::String,
        author: address,
    }   

    /// The shared notebook object
    public struct Notebook has 
    key {
        id: UID,
        pages: vector<Page>,
    }

    /// Create new empty notebook
    public fun new_notebook(ctx: &mut TxContext): Notebook {
        Notebook {
            id: object::new(ctx),
            pages: vector::empty<Page>(),
        }
    }

    /// Add page
    public fun add_page(notebook: &mut Notebook, content: string::String, ctx: &TxContext) {
        let page = Page { content, author: sender(ctx) };
        vector::push_back(&mut notebook.pages, page);
    }

    /// Read total pages
    public fun page_count(notebook: &Notebook): u64 {
        vector::length(&notebook.pages)
    }
}

