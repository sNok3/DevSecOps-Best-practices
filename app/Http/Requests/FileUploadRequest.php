<?php

namespace App\Http\Requests;

use App\Support\InputRules;
use Illuminate\Validation\Validator;

class FileUploadRequest extends SecureFormRequest
{
    public function rules(): array
    {
        $types = config('vault.allowed_mimes');

        return [
            // `mimes` checks the real content type (magic bytes), not only the extension the client sends.
            'file' => ['required', 'file', 'max:'.config('vault.max_upload_kb'), 'mimes:'.implode(',', $types)],
        ];
    }

    /** The client-supplied file name is input too: it is shown back to the user, so it is allow-listed. */
    public function after(): array
    {
        return [function (Validator $validator) {
            $file = $this->file('file');
            if ($file && ! preg_match(InputRules::FILE_NAME, $file->getClientOriginalName())) {
                $validator->errors()->add('file', 'The file name contains characters that are not allowed.');
            }
            if ($file && $file->isValid() && ! self::isClean($file->getMimeType(), (string) file_get_contents($file->getRealPath()))) {
                $validator->errors()->add('file', 'The file contains data that does not belong to its type.');
            }
        }];
    }

    /**
     * Hacking Week F-02: a real PNG with PHP appended passed the magic-byte check. Binary types must end at
     * their end marker and may not contain PHP code anywhere.
     * shortcut: a payload inside a PNG/JPEG metadata chunk without "<?php" still passes; re-encode images with GD if uploads are ever served inline.
     */
    public static function isClean(string $mime, string $content): bool
    {
        if ($mime === 'text/plain') {
            return true;
        }
        if (stripos($content, '<?php') !== false) {
            return false;
        }

        return match ($mime) {
            'image/png' => str_ends_with($content, "IEND\xAE\x42\x60\x82"),
            'image/jpeg' => str_ends_with($content, "\xFF\xD9"),
            'application/pdf' => (bool) preg_match('/%%EOF\s*$/', $content),
            default => true,
        };
    }
}
