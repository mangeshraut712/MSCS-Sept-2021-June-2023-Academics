"""Snapshot of cleanText in emotion_review.ipynb for the standalone experiment."""
import re
import neattext as nt

# Remove obstructions that would hinder tokenization or be hard to remove after
def cleanText(content):
    # Make everything lowercase
    content = content.lower()
    
    # Remove website URLs
    content = re.sub(r'((https?|ftp|smtp):\/\/)?(www.)?[a-z0-9]+\.[a-z]+(\/[a-z0-9-_#]+\/?)*', ' ', content)

    # Remove ending punctuation and hyphens between words and separate with a space instead
    content = re.sub(r'(?<=\w)([\.!?,-]+)(?=\w+)',' ', content)
    
    # Remove twitter handles
    content = re.sub(r'(@\w+)', '', content)
    
    # Use neattext to automate some text cleaning
    tf = nt.TextFrame(content)
    tf.remove_urls()
    
    # Switch to normal regex to remove ending punctuation and hyphens between words
    content = tf.text
    content = re.sub(r'(?<=\w)([\.!?-]+)(?=\w+)','', content)
    
    # Switch back to neattext for the other functions
    tf = nt.TextFrame(content)
    tf.remove_emails()
    tf.remove_phone_numbers()
    tf.remove_numbers()
    tf.remove_emojis()
#     tf.remove_stopwords()
    
    # Switch to regex to remove twitter handles
    content = tf.text
    content = re.sub(r'(@\w+)', '', content)
    
    # Use neattext again to remove punctuation
    tf = nt.TextFrame(content)
    tf.remove_special_characters()
    
    # Use regex to undo some texting slang
    content = tf.text
    content = re.sub(r'(?<=\W)(u)(?=\W)', 'you', content)
    content = re.sub(r'(?<=\W)(bc)(?=\W)', 'because', content)
    content = re.sub(r'(?<=\W)(bf)(?=\W)', 'boyfriend', content)
    content = re.sub(r'(?<=\W)(gf)(?=\W)', 'girlfriend', content)
    content = re.sub(r'(?<=\W)(n)(?=\W)', 'and', content)
    content = re.sub(r'(?<=\W)(rn)(?=\W)', 'right now', content)
    content = re.sub(r'(?<=\W)(r)(?=\W)', 'are', content)
    content = re.sub(r'(?<=\W)(y)(?=\W)', 'why', content)
    content = re.sub(r'(?<=\W)(b)(?=\W)', 'be', content)
    content = re.sub(r'(?<=\W)(w)(?=\W)', 'with', content)
    
    # Remove successive whitespace
    content = re.sub(r'\s{2,}', ' ', content)
    
    return content
