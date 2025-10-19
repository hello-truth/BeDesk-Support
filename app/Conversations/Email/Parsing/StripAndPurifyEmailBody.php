<?php

namespace App\Conversations\Email\Parsing;

use App\Conversations\Messages\MessageBodyPurifier;
use Common\AI\Llm;
use Common\AI\Providers\ProviderParams;
use EmailReplyParser\Parser\EmailParser;
use Illuminate\Support\Facades\View;

class StripAndPurifyEmailBody
{
    public function execute(string $body, string $type): string|null
    {
        $processedBody = null;
        if (config('services.openai.api_key')) {
            $processedBody = $this->usingOpenAi($body, $type);
        }
        if (!$processedBody) {
            $processedBody = $this->usingLocalParsers($body, $type);
        }
        return $processedBody;
    }

    protected function usingOpenAi(string $body, string $type): string|null
    {
        // run through common quoted text and signature strippers, incase llm missed some
        if ($type === 'html') {
            $strippedBody = $this->stripCommonQuotedTextAndSignature($body);
            $body = (new MessageBodyPurifier())->emailBody($strippedBody);
        } else {
            $body = (new EmailParser())->parse($body)->getVisibleText();
        }

        $prompt = View::make('tickets.clean-email-body-prompt', [
            'email' => $body,
        ])->render();

        $strippedBody = Llm::resolveProvider(
            new ProviderParams(prompt: $prompt, temperature: 0),
        )->generateText()->output;

        return html_entity_decode($strippedBody);
    }

    protected function usingLocalParsers(
        string $body,
        string $type,
    ): string|null {
        if ($type === 'plain') {
            return (new EmailParser())->parse($body)->getVisibleText();
        } else {
            $strippedHtml = $this->stripCommonQuotedTextAndSignature($body);
            return (new MessageBodyPurifier())->emailBody($strippedHtml);
        }
    }

    protected function stripCommonQuotedTextAndSignature(string $body): string
    {
        $body = (new StripQuotedEmailText())->execute($body);
        return (new StripEmailSignature())->execute($body);
    }
}
